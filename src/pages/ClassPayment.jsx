import { useEffect, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { getApplicationData } from '../utils/applicationData'
import { getFormId } from '../utils/formId'
import { getAccountStorageKey, getSessionInfo } from '../utils/session'
import ClassLayout from '../layouts/ClassLayout'
import { getClasses } from '../services/applicationService'
import { createPayment, getPaymentGatewayName, getPaymentStatus, processEasebuzzPayment } from '../services/paymentService'
import toast from 'react-hot-toast'

const PAYMENT_ORDER_KEY = 'paymentOrderId'

function getPaymentPayload(response) {
  return response?.data ?? response ?? {}
}

function getGatewayName(response) {
  const data = response?.data ?? response
  const gateway = Array.isArray(data) ? data[0] : data
  const name = typeof gateway === 'string'
    ? gateway
    : gateway?.payment_gateway_name ?? gateway?.gateway_name ?? gateway?.gatewayName ?? gateway?.gateway ?? gateway?.name

  if (!name) throw new Error('Payment gateway name is missing from the response.')
  return String(name).trim().toLowerCase().replace(/[^a-z0-9]/g, '')
}

function getPaymentState(payment) {
  const value = String(payment?.status ?? '').toLowerCase()
  if (['s', 'success', 'successful', 'paid', 'completed'].includes(value)) return 'successful'
  if (['failed', 'failure', 'cancelled', 'canceled', 'declined'].includes(value)) return 'failed'
  return 'awaiting'
}

function getSavedOrderId(classId) {
  const savedPayment = localStorage.getItem(getAccountStorageKey(PAYMENT_ORDER_KEY, classId))
  if (!savedPayment) return null
  if (!savedPayment.startsWith('{')) return savedPayment

  try {
    const parsedPayment = JSON.parse(savedPayment)
    return parsedPayment.order_id ?? parsedPayment.orderId ?? null
  } catch {
    return null
  }
}

function ClassPayment() {
  const navigate = useNavigate()
  const { classId } = useParams()
  const [searchParams] = useSearchParams()
  const [classData, setClassData] = useState(null)
  const [loadingClass, setLoadingClass] = useState(true)
  const appData = getApplicationData(classId)
  const formId = getFormId(classId)

  const [payment, setPayment] = useState(null)
  const [status, setStatus] = useState(() => (
    searchParams.get('order_id') || searchParams.get('orderId') ? 'processing' : 'pending'
  ))
  const [errorMessage, setErrorMessage] = useState('')

  const savedOrderId = getSavedOrderId(classId)

  useEffect(() => {
    getClasses()
      .then(async (result) => {
        const selected = (result.data ?? result).find((item) => String(item.class_id ?? item.id) === String(classId))
        if (selected) {
          if (selected.account_id === undefined || selected.account_id === null || selected.account_id === '') {
            throw new Error('The selected class has no account ID.')
          }
          const gatewayResult = await getPaymentGatewayName(selected.account_id)
          if (gatewayResult?.success === false) {
            throw new Error(gatewayResult.message || 'Unable to load payment gateway details.')
          }
          const gatewayName = getGatewayName(gatewayResult)
          if (!selected.bank_account_name) {
            throw new Error('The selected class has no bank account name.')
          }
          setClassData({
            id: String(selected.class_id ?? selected.id),
            label: selected.label ?? selected.class_name ?? selected.name ?? classId,
            accountId: selected.account_id,
            accountName: selected.bank_account_name,
            gatewayName,
            feeStructure: { totalFee: Number(selected.application_form_fee ?? 0) },
          })
        }
      })
      .catch((error) => setErrorMessage(error.message || 'Unable to load class details from the server.'))
      .finally(() => setLoadingClass(false))
  }, [classId])

  useEffect(() => {
    const orderId = searchParams.get('order_id') || searchParams.get('orderId')
    if (!orderId) return undefined

    let active = true
    getPaymentStatus(orderId)
      .then((result) => {
        if (!active) return
        const nextPayment = getPaymentPayload(result)
        setPayment(nextPayment)
        setStatus(getPaymentState(nextPayment))
        localStorage.setItem(getAccountStorageKey(PAYMENT_ORDER_KEY, classId), JSON.stringify(nextPayment))
        if (getPaymentState(nextPayment) === 'successful') toast.success('Payment successful')
      })
      .catch(() => {
        if (!active) return
        setStatus('failed')
        setErrorMessage('We could not verify this payment. Please try again.')
      })

    return () => { active = false }
  }, [classId, searchParams])

  if (loadingClass) return <ClassLayout><p className="text-center text-slate-500 py-10">Loading payment details...</p></ClassLayout>
  if (!classData) return <ClassLayout><p className="text-center text-slate-600 py-10">{errorMessage || 'Class not found.'}</p></ClassLayout>

  const student = appData.student || {}
  const studentName = [student.firstName, student.lastName].filter(Boolean).join(' ') || '—'
  // Amount comes from the backend: the payment record once available,
  // otherwise the class's application form fee from the classes API.
  const amount = Number(payment?.amount ?? classData.feeStructure.totalFee ?? 0)
  const orderId = payment?.order_id ?? payment?.orderId ?? searchParams.get('order_id') ?? searchParams.get('orderId')

  const handlePay = async () => {
    setStatus('processing')
    setErrorMessage('')

    try {
      if (!formId) {
        throw new Error('Please save the student details before starting payment.')
      }

      let result
      let nextPayment
      let nextOrderId
      let redirectUrl

      if (classData.gatewayName.includes('easebuzz')) {
        const parents = appData.parents || {}
        const session = getSessionInfo()
        const primaryParent = parents.smsContact === 'mother' ? 'mother' : 'father'
        const secondaryParent = primaryParent === 'mother' ? 'father' : 'mother'
        const orderId = `EB${Date.now()}${Math.floor(Math.random() * 1001)}`
        const paymentDetails = {
          OrderId: orderId,
          form_id: formId,
          account_name: classData.accountName,
          amount,
          firstname: student.firstName || '',
          parent_name:
            parents[`${primaryParent}Name`] ||
            parents[`${secondaryParent}Name`] ||
            session.fullName ||
            '',
          email:
            parents[`${primaryParent}Email`] ||
            parents[`${secondaryParent}Email`] ||
            (session.mode === 'email' ? session.contact : ''),
          phone:
            parents[`${primaryParent}Mobile`] ||
            parents[`${secondaryParent}Mobile`] ||
            (session.mode === 'mobile' ? session.contact : ''),
          lastname: student.lastName || '',
          productinfo: 'Admission Fee',
          nar_id: session.narId,
        }
        result = await processEasebuzzPayment(paymentDetails)
        nextPayment = getPaymentPayload(result)
        nextOrderId = orderId
        redirectUrl = nextPayment.redirect_url
      } else if (classData.gatewayName.includes('worldline')) {
        result = await createPayment(formId)
        nextPayment = getPaymentPayload(result)
        nextOrderId = nextPayment.order_id ?? nextPayment.orderId
        redirectUrl = nextPayment.bank_acs_url
      } else {
        throw new Error(`Unsupported payment gateway: ${classData.gatewayName}`)
      }

      if (result?.success === false || nextPayment.success === false) {
        throw new Error(result.message || nextPayment.message || 'Payment cannot be started for this form.')
      }
      if (!nextOrderId || !redirectUrl) {
        throw new Error('Payment gateway details are missing from the response.')
      }
      setPayment(nextPayment)
      localStorage.setItem(getAccountStorageKey(PAYMENT_ORDER_KEY, classId), nextOrderId)
      window.location.assign(redirectUrl)
    } catch (error) {
      setStatus('failed')
      const message = error.response?.data?.message || error.message || 'Unable to start payment. Please try again.'
      setErrorMessage(message)
      toast.error(message)
    }
  }

  const goToReceipt = () => {
    navigate(`/class/${classId}/application/receipt`)
  }

  return (
    <ClassLayout>
      <div className="bg-white rounded-xl shadow-sm p-6 max-w-2xl mx-auto">
        <h2 className="text-center text-teal-700 font-semibold mb-6 border-b border-slate-200 pb-3">
          💳 Application Fee Payment
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6 text-sm">
          <div>
            <p className="text-slate-500">Form ID</p>
            <p className="font-semibold text-slate-800">{formId}</p>
          </div>
          <div>
            <p className="text-slate-500">Student Name</p>
            <p className="font-semibold text-slate-800">{studentName}</p>
          </div>
          <div>
            <p className="text-slate-500">Class</p>
            <p className="font-semibold text-slate-800">{classData.label}</p>
          </div>
          <div>
            <p className="text-slate-500">Amount</p>
            <p className="font-semibold text-slate-800">
              {amount ? `Rs. ${amount.toLocaleString()}/-` : '—'}
            </p>
          </div>
          {status === 'successful' && orderId && (
            <div>
              <p className="text-slate-500">Order ID</p>
              <p className="font-semibold text-slate-800">{orderId}</p>
            </div>
          )}
        </div>

        {status === 'pending' && (
          <>
                        <p className="text-sm text-slate-600 mb-6">You will be redirected to a secure payment page to choose a payment method and complete the transaction.</p>
            <button
              onClick={handlePay}
              className="w-full bg-navy text-white text-sm font-medium py-3 rounded-lg hover:bg-navy-light"
            >
              Continue
            </button>
          </>
        )}

        {status === 'processing' && (
          <div className="text-center py-10">
            <div className="w-10 h-10 border-4 border-blue-900 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm text-slate-600">Verifying your payment...</p>
          </div>
        )}

        {status === 'awaiting' && (
          <div className="text-center py-8">
            <p className="text-lg font-semibold text-slate-800 mb-1">Payment Pending</p>
            <p className="text-sm text-slate-500 mb-6">The gateway has not returned a final result yet.</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-navy text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-navy-light"
            >
              Check Status Again
            </button>
          </div>
        )}

        {status === 'successful' && (
          <div className="text-center py-8">
            <div className="w-14 h-14 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
              ✓
            </div>
            <p className="text-lg font-semibold text-slate-800 mb-1">Payment Successful</p>
            <p className="text-sm text-slate-500 mb-6">Your application fee has been received.</p>
            <button
              onClick={goToReceipt}
              className="bg-navy text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-navy-light"
            >
              View Receipt
            </button>
          </div>
        )}

        {status === 'failed' && (
          <div className="text-center py-8">
            <div className="w-14 h-14 bg-red-100 text-red-700 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
              ✕
            </div>
            <p className="text-lg font-semibold text-slate-800 mb-1">Payment Failed</p>
            <p className="text-sm text-slate-500 mb-6">{errorMessage || 'Something went wrong. Please try again.'}</p>
            {savedOrderId && errorMessage.toLowerCase().includes('already') && (
              <button
                onClick={() => navigate(`/class/${classId}/application/payment-result?order_id=${encodeURIComponent(savedOrderId)}`)}
                className="bg-green-700 text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-green-800 mr-2"
              >
                View Existing Payment
              </button>
            )}
            <button
              onClick={() => setStatus('pending')}
              className="bg-navy text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-navy-light"
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </ClassLayout>
  )
}

export default ClassPayment