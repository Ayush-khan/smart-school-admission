import apiClient from './apiClient'

export async function getPaymentGatewayName(accountId) {
	const formData = new FormData()
	formData.append('account_id', String(accountId))

	const response = await apiClient.post('/api/get_payment_gateway_name', formData, {
		headers: { 'Content-Type': 'multipart/form-data' },
	})
	return response.data
}

export async function createPayment(formId) {
	const response = await apiClient.post('/api/admission/payment/create', {
		form_id: formId,
	})
	return response.data
}

export async function processEasebuzzPayment(payload) {
	const response = await apiClient.post('/api/EB_online_payment_process', payload)
	return response.data
}

export async function getPaymentStatus(orderId) {
	const response = await apiClient.get(`/api/admission/payment/${encodeURIComponent(orderId)}`)
	return response.data
}

// The callback is called server-to-server by Worldline. It must not be called
// from the browser.
//payment gateway changes