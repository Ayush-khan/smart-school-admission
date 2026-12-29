<<<<<<< HEAD
// // import { useState, useRef, useEffect, useCallback } from 'react'
// // import { useNavigate } from 'react-router-dom'
// // import toast from 'react-hot-toast'
// // import EnquiryModal from '../components/EnquiryModal'
// // import EnquiryDetailsModal from '../components/EnquiryDetailsModal'
// // import SchoolIdentity from '../components/SchoolIdentity'
// // import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// // import { faDownload } from '@fortawesome/free-solid-svg-icons'
// // import { getClasses, getClassesForUser, getEnquiryClasses, getDashboard, listOnlineForms, downloadOnlineFormPdf, listAdmissionEnquiries } from '../services/applicationService'
// // import { getErrorMessage } from '../services/apiHelpers'
// // import { getSessionInfo, clearSession } from '../utils/session'
// // import { clearFormId, saveFormId } from '../utils/formId'
// // import { clearApplicationData, getResumePath, isApplicationComplete } from '../utils/applicationData'
// // import { formatClassLabel } from '../utils/classLabel'
// // import { formatDMY } from '../utils/validators'

// // const PAYMENT_INCOMPLETE_MESSAGE = 'Please complete all the required details before proceeding with the payment.'
// // const SESSION_EXPIRED_MESSAGE = 'Your session has expired. Please log in again.'

// // function Dashboard() {
// //   const navigate = useNavigate()
// //   const [showEnquiry, setShowEnquiry] = useState(false)
// //   const [viewEnquiry, setViewEnquiry] = useState(null) // enquiry shown in the details popup
// //   const [dropdownOpen, setDropdownOpen] = useState(false)
// //   const dropdownRef = useRef(null)
// //   const [activeTab, setActiveTab] = useState('applications')

// //   const { fullName, narId, contact } = getSessionInfo()

// //   const [classes, setClasses] = useState([])
// //   const [loadingClasses, setLoadingClasses] = useState(true)

// //   const [userClasses, setUserClasses] = useState([])
// //   const [loadingUserClasses, setLoadingUserClasses] = useState(true)

// //   const [summary, setSummary] = useState({ totalFormsRegistered: 0, amountPaid: 0 })
// //   const [loadingSummary, setLoadingSummary] = useState(true)

// //   const [forms, setForms] = useState([])
// //   const [loadingForms, setLoadingForms] = useState(true)
// //   const [applications, setApplications] = useState([])

// //   // ASSUMPTION: no confirmed way to scope this to just the logged-in user's
// //   // own enquiries — see note in applicationService.js. Must be confirmed with
// //   // backend before this is trusted in production.
// //   const [enquiries, setEnquiries] = useState([])
// //   const [loadingEnquiries, setLoadingEnquiries] = useState(true)
// //   const [enquiryClasses, setEnquiryClasses] = useState([])

// //   const mountedRef = useRef(true)
// //   useEffect(() => {
// //     mountedRef.current = true
// //     return () => {
// //       mountedRef.current = false
// //     }
// //   }, [])

// //   const loadClasses = useCallback(async () => {
// //     try {
// //       const result = await getClasses()
// //       const list = result.data ?? result
// //       if (mountedRef.current) setClasses(Array.isArray(list) ? list : [])
// //     } catch (err) {
// //       if (mountedRef.current) toast.error(getErrorMessage(err, 'Could not load classes.'))
// //     } finally {
// //       if (mountedRef.current) setLoadingClasses(false)
// //     }
// //   }, [])

// //   const loadUserClasses = useCallback(async () => {
// //     if (!narId) return

// //     try {
// //       const result = await getClassesForUser(narId)
// //       const list = result.data ?? result
// //       if (mountedRef.current) setUserClasses(Array.isArray(list) ? list : [])
// //     } catch (err) {
// //       if (mountedRef.current) toast.error(getErrorMessage(err, 'Could not load classes.'))
// //     } finally {
// //       if (mountedRef.current) setLoadingUserClasses(false)
// //     }
// //   }, [narId])

// //   // silent = true on refreshes, so no error toast and no loading flicker
// //   const loadSummary = useCallback(async (silent = false) => {
// //     if (!narId) return

// //     try {
// //       const result = await getDashboard(narId)
// //       const data = result.data ?? result
// //       if (mountedRef.current && data) {
// //         setSummary({
// //           totalFormsRegistered: data.forms_count ?? 0,
// //           amountPaid: data.amount_paid ?? 0,
// //         })
// //         setApplications(Array.isArray(data.applications) ? data.applications : [])
// //       }

// //     } catch (err) {
// //       if (mountedRef.current && !silent) toast.error(getErrorMessage(err, 'Could not load dashboard summary.'))
// //     } finally {
// //       if (mountedRef.current) setLoadingSummary(false)
// //     }
// //   }, [narId])

// //   const loadForms = useCallback(async (silent = false) => {
// //     try {
// //       if (!narId) return
// //       const result = await listOnlineForms({ nar_id: narId })
// //       const list = result.data ?? result

// //       if (mountedRef.current) setForms(Array.isArray(list) ? list : [])
// //     } catch (err) {
// //       if (mountedRef.current && !silent) toast.error(getErrorMessage(err, 'Could not load your applications.'))
// //     } finally {
// //       if (mountedRef.current) setLoadingForms(false)
// //     }
// //   }, [narId])

// //   const loadEnquiries = useCallback(async (silent = false) => {
// //     if (!narId) return

// //     try {
// //       // ASSUMPTION: passing nar_id/contact as filters — UNCONFIRMED whether
// //       // backend actually honors these. Verify via Network tab.
// //       const result = await listAdmissionEnquiries({ nar_id: narId, contact })
// //       const d = result?.data
// //       const list = Array.isArray(d) ? d : d?.enquiries ?? d?.data ?? []
// //       if (mountedRef.current) setEnquiries(Array.isArray(list) ? list : [])
// //     } catch (err) {
// //       if (mountedRef.current && !silent) toast.error(getErrorMessage(err, 'Could not load enquiries.'))
// //     } finally {
// //       if (mountedRef.current) setLoadingEnquiries(false)
// //     }
// //   }, [narId, contact])

// //   const refreshCounts = useCallback(
// //     (silent = false) => {
// //       loadSummary(silent)
// //       loadForms(silent)
// //       loadEnquiries(silent)
// //     },
// //     [loadSummary, loadForms, loadEnquiries],
// //   )

// //   // First load
// //   useEffect(() => {
// //     if (!narId) {
// //       toast.error(SESSION_EXPIRED_MESSAGE, { id: 'session-expired' })
// //       navigate('/login', { replace: true })
// //       return
// //     }

// //     loadClasses()
// //     loadUserClasses()
// //     refreshCounts(false)
// //     getEnquiryClasses()
// //       .then((r) => {
// //         const list = r?.data?.classes ?? []
// //         if (mountedRef.current) setEnquiryClasses(Array.isArray(list) ? list : [])
// //       })
// //       .catch(() => { })
// //   }, [loadClasses, loadUserClasses, navigate, narId, refreshCounts])

// //   // Refresh counts when the user comes back to this tab
// //   useEffect(() => {
// //     const onVisible = () => {
// //       if (document.visibilityState === 'visible') refreshCounts(true)
// //     }
// //     document.addEventListener('visibilitychange', onVisible)
// //     return () => document.removeEventListener('visibilitychange', onVisible)
// //   }, [refreshCounts])
=======
// // import { useState, useRef, useEffect, useCallback } from "react";
// // import { useNavigate } from "react-router-dom";
// // import toast from "react-hot-toast";
// // import EnquiryModal from "../components/EnquiryModal";
// // import EnquiryDetailsModal from "../components/EnquiryDetailsModal";
// // import SchoolIdentity from "../components/SchoolIdentity";
// // import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// // import { faDownload } from "@fortawesome/free-solid-svg-icons";
// // import {
// //   getClasses,
// //   getClassesForUser,
// //   getEnquiryClasses,
// //   getDashboard,
// //   listOnlineForms,
// //   downloadOnlineFormPdf,
// //   listAdmissionEnquiries,
// // } from "../services/applicationService";
// // import { getErrorMessage } from "../services/apiHelpers";
// // import { getSessionInfo, clearSession } from "../utils/session";
// // import { clearFormId, saveFormId } from "../utils/formId";
// // import {
// //   clearApplicationData,
// //   getResumePath,
// //   isApplicationComplete,
// // } from "../utils/applicationData";
// // import { formatClassLabel } from "../utils/classLabel";
// // import { formatDMY } from "../utils/validators";

// // const PAYMENT_INCOMPLETE_MESSAGE =
// //   "Please complete all the required details before proceeding with the payment.";
// // const SESSION_EXPIRED_MESSAGE =
// //   "Your session has expired. Please log in again.";

// // const getSelectedShift = (cls) => {
// //   const raw =
// //     cls?.type ??
// //     cls?.shift ??
// //     cls?.class_type ??
// //     cls?.shift_id ??
// //     cls?.shift_name ??
// //     "";
// //   return raw === null || raw === undefined ? "" : String(raw).trim();
// // };

// // const formatShiftSuffix = (typeValue) => {
// //   const normalized = String(typeValue ?? "").trim();
// //   if (!normalized) return "";
// //   if (normalized.toLowerCase() === "any") return "Any";
// //   return normalized
// //     .toLowerCase()
// //     .replace(/\b\w/g, (char) => char.toUpperCase());
// // };

// // const stripTrailingShift = (label) =>
// //   String(label ?? "")
// //     .replace(/\s*\([^)]*\)\s*$/, "")
// //     .trim();

// // const buildCompactForms = (list) =>
// //   (Array.isArray(list) ? list : []).map((item) => ({
// //     form_id: item.form_id,
// //     first_name: item.first_name ?? "",
// //     class_id: item.class_id,
// //     type: item.type ?? item.shift ?? "",
// //   }));

// // function Dashboard() {
// //   const navigate = useNavigate();
// //   const [showEnquiry, setShowEnquiry] = useState(false);
// //   const [viewEnquiry, setViewEnquiry] = useState(null);
// //   const [dropdownOpen, setDropdownOpen] = useState(false);
// //   const dropdownRef = useRef(null);
// //   const [activeTab, setActiveTab] = useState("applications");
// //   const { fullName, narId, contact } = getSessionInfo();
// //   const [classes, setClasses] = useState([]);
// //   const [loadingClasses, setLoadingClasses] = useState(true);
// //   const [userClasses, setUserClasses] = useState([]);
// //   const [loadingUserClasses, setLoadingUserClasses] = useState(true);
// //   const [summary, setSummary] = useState({
// //     totalFormsRegistered: 0,
// //     amountPaid: 0,
// //   });
// //   const [loadingSummary, setLoadingSummary] = useState(true);
// //   const [forms, setForms] = useState([]);
// //   const [loadingForms, setLoadingForms] = useState(true);
// //   const [applications, setApplications] = useState([]);
// //   const [enquiries, setEnquiries] = useState([]);
// //   const [loadingEnquiries, setLoadingEnquiries] = useState(true);
// //   const [enquiryClasses, setEnquiryClasses] = useState([]);
// //   const mountedRef = useRef(true);

// //   useEffect(() => {
// //     mountedRef.current = true;
// //     return () => {
// //       mountedRef.current = false;
// //     };
// //   }, []);

// //   const loadClasses = useCallback(async () => {
// //     try {
// //       const result = await getClasses();
// //       const list = result.data ?? result;
// //       if (mountedRef.current) setClasses(Array.isArray(list) ? list : []);
// //     } catch (err) {
// //       if (mountedRef.current)
// //         toast.error(getErrorMessage(err, "Could not load classes."));
// //     } finally {
// //       if (mountedRef.current) setLoadingClasses(false);
// //     }
// //   }, []);

// //   const loadUserClasses = useCallback(async () => {
// //     if (!narId) return;
// //     try {
// //       const result = await getClassesForUser(narId);
// //       const list = result.data ?? result;
// //       if (mountedRef.current) setUserClasses(Array.isArray(list) ? list : []);
// //     } catch (err) {
// //       if (mountedRef.current)
// //         toast.error(getErrorMessage(err, "Could not load classes."));
// //     } finally {
// //       if (mountedRef.current) setLoadingUserClasses(false);
// //     }
// //   }, [narId]);

// //   const loadSummary = useCallback(
// //     async (silent = false) => {
// //       if (!narId) return;
// //       try {
// //         const result = await getDashboard(narId);
// //         const data = result.data ?? result;
// //         if (mountedRef.current && data) {
// //           setSummary({
// //             totalFormsRegistered: data.forms_count ?? 0,
// //             amountPaid: data.amount_paid ?? 0,
// //           });
// //           setApplications(
// //             Array.isArray(data.applications) ? data.applications : [],
// //           );
// //         }
// //       } catch (err) {
// //         if (mountedRef.current && !silent)
// //           toast.error(
// //             getErrorMessage(err, "Could not load dashboard summary."),
// //           );
// //       } finally {
// //         if (mountedRef.current) setLoadingSummary(false);
// //       }
// //     },
// //     [narId],
// //   );

// //   const loadForms = useCallback(
// //     async (silent = false) => {
// //       try {
// //         if (!narId) return;
// //         const result = await listOnlineForms({ nar_id: narId });
// //         const list = result.data ?? result;
// //         const safeList = Array.isArray(list) ? list : [];
// //         if (mountedRef.current) setForms(safeList);
// //         try {
// //           sessionStorage.setItem(
// //             `existing_admission_forms_${narId}`,
// //             JSON.stringify(buildCompactForms(safeList)),
// //           );
// //         } catch {
// //           // Ignore storage quota / privacy mode errors
// //         }
// //       } catch (err) {
// //         if (mountedRef.current && !silent)
// //           toast.error(
// //             getErrorMessage(err, "Could not load your applications."),
// //           );
// //       } finally {
// //         if (mountedRef.current) setLoadingForms(false);
// //       }
// //     },
// //     [narId],
// //   );

// //   const loadEnquiries = useCallback(
// //     async (silent = false) => {
// //       if (!narId) return;
// //       try {
// //         const result = await listAdmissionEnquiries({ nar_id: narId, contact });
// //         const d = result?.data;
// //         const list = Array.isArray(d) ? d : (d?.enquiries ?? d?.data ?? []);
// //         if (mountedRef.current) setEnquiries(Array.isArray(list) ? list : []);
// //       } catch (err) {
// //         if (mountedRef.current && !silent)
// //           toast.error(getErrorMessage(err, "Could not load enquiries."));
// //       } finally {
// //         if (mountedRef.current) setLoadingEnquiries(false);
// //       }
// //     },
// //     [narId, contact],
// //   );

// //   const refreshCounts = useCallback(
// //     (silent = false) => {
// //       loadSummary(silent);
// //       loadForms(silent);
// //       loadEnquiries(silent);
// //     },
// //     [loadSummary, loadForms, loadEnquiries],
// //   );

// //   useEffect(() => {
// //     if (!narId) {
// //       toast.error(SESSION_EXPIRED_MESSAGE, { id: "session-expired" });
// //       navigate("/login", { replace: true });
// //       return;
// //     }
// //     loadClasses();
// //     loadUserClasses();
// //     refreshCounts(false);
// //     getEnquiryClasses()
// //       .then((r) => {
// //         const list = r?.data?.classes ?? [];
// //         if (mountedRef.current)
// //           setEnquiryClasses(Array.isArray(list) ? list : []);
// //       })
// //       .catch(() => {});
// //   }, [loadClasses, loadUserClasses, navigate, narId, refreshCounts]);

// //   useEffect(() => {
// //     const onVisible = () => {
// //       if (document.visibilityState === "visible") refreshCounts(true);
// //     };
// //     document.addEventListener("visibilitychange", onVisible);
// //     return () => document.removeEventListener("visibilitychange", onVisible);
// //   }, [refreshCounts]);
>>>>>>> develop

// //   useEffect(() => {
// //     const handleClickOutside = (e) => {
// //       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
<<<<<<< HEAD
// //         setDropdownOpen(false)
// //       }
// //     }
// //     document.addEventListener('mousedown', handleClickOutside)
// //     return () => document.removeEventListener('mousedown', handleClickOutside)
// //   }, [])

// //   const handleClassSelect = (selectedClass) => {
// //     setDropdownOpen(false)
// //     const classId = selectedClass.id ?? selectedClass.class_id
// //     clearFormId(classId)
// //     clearApplicationData(classId) // new admission starts empty; older forms keep their own saved data
// //     navigate(`/class/${classId}/instructions`, {
// //       state: {
// //         academicYr: selectedClass.academic_yr ?? selectedClass.academicYear,
// //         classType: selectedClass.type ?? selectedClass.shift ?? '',
// //       },
// //     })
// //   }

// //   const handleLogout = () => {
// //     clearSession()
// //     navigate('/login')
// //   }

// //   const handleEditForm = (form) => {
// //     saveFormId(form.class_id, form.form_id)
// //     navigate(getResumePath(form.class_id))
// //   }

// //   const handlePayForm = (form) => {
// //     if (!isApplicationComplete(form.class_id, form.form_id)) {
// //       toast.error(PAYMENT_INCOMPLETE_MESSAGE, { id: 'payment-incomplete' })
// //       return
// //     }
// //     saveFormId(form.class_id, form.form_id)
// //     navigate(`/class/${form.class_id}/application/payment`)
// //   }

// //   const handleDownloadForm = async (form) => {
// //     try {
// //       const blob = await downloadOnlineFormPdf(form.form_id, narId)
// //       const url = window.URL.createObjectURL(blob)
// //       const link = document.createElement('a')
// //       link.href = url
// //       link.download = `${form.form_id}.pdf`
// //       link.click()
// //       window.URL.revokeObjectURL(url)
// //     } catch (err) {
// //       toast.error(getErrorMessage(err, 'Could not download the form.'))
// //     }
// //   }

// //   // Find a class by id. Looks in every class list we load (all classes, the classes this
// //   // user can apply to, and the enquiry classes), so a name is found even if one list is
// //   // empty or does not contain that class.
// //   const findClassById = (classId) => {
// //     if (classId === undefined || classId === null || classId === '') return undefined
// //     const sameId = (c) => String(c.id ?? c.class_id) === String(classId)
// //     return classes.find(sameId) ?? userClasses.find(sameId) ?? enquiryClasses.find(sameId)
// //   }

// //   // Application table "Class" column: class name (+ shift). If the form row already has the
// //   // class name from the API, that is used when no class list matches; the raw id is the last resort.
// //   const getClassLabel = (classId, form) => {
// //     const match = findClassById(classId)
// //     if (match) return formatClassLabel(match)
// //     return form?.class_name ?? form?.class ?? classId
// //   }

// //   // The enquiries API returns the class NAME in "class" (e.g. "1", "Nursery"),
// //   // not an id. If a class_id is ever sent, match it; otherwise show the name as is.
// //   const getEnquiryClassLabel = (enquiry) => {
// //     const match = findClassById(enquiry.class_id)
// //     if (match) return formatClassLabel(match)
// //     return enquiry.class_name ?? enquiry.class ?? '—'
// //   }

// //   // Academic year the enquiry was made for, e.g. "2027-2028".
// //   // Preferably sent by the enquiries API (academic_yr / academic_year); if only class_id
// //   // comes, fall back to the year of the matching class.
// //   const getEnquiryAcademicYear = (enquiry) => {
// //     const direct = enquiry.academic_yr ?? enquiry.academic_year
// //     if (direct) return direct
// //     const match = findClassById(enquiry.class_id)
// //     return match?.academic_yr ?? match?.academic_year ?? '—'
// //   }

// //   // Table "Class" column: class + academic year in brackets, e.g. "Nursery (2027-2028)".
// //   // Shows only the class until the API sends the academic year.
// //   const getEnquiryClassWithYear = (enquiry) => {
// //     const label = getEnquiryClassLabel(enquiry)
// //     const year = getEnquiryAcademicYear(enquiry)
// //     return year && year !== '—' ? `${label} (${year})` : label
// //   }

// //   // Date the enquiry was made, shown as dd/mm/yyyy. The enquiries API should send it as
// //   // enquiry_date (or created_at / date) in yyyy-mm-dd format; '—' until it does.
// //   const getEnquiryDate = (enquiry) =>
// //     formatDMY(enquiry.enquiry_date ?? enquiry.created_at ?? enquiry.date ?? '') || '—'

// //   const getFullName = (form) => {
// //     return [form.first_name, form.mid_name, form.last_name].filter(Boolean).join(' ')
// //   }

// //   // ASSUMPTION: field names for an enquiry row are unconfirmed — verify via
// //   // Network tab once you have real enquiry data and correct these.
// //   const getEnquiryStudentName = (enquiry) => {
// //     return (
// //       [enquiry.first_name, enquiry.middle_name, enquiry.last_name].filter(Boolean).join(' ') ||
// //       enquiry.student_name ||
// //       '—'
// //     )
// //   }

// //   // Payment info comes from the dashboard API (applications[]), matched by form_id.
// //   const getAppInfo = (form) => applications.find((a) => String(a.form_id) === String(form.form_id))

// //   const getPaymentStatus = (form) =>
// //     getAppInfo(form)?.payment_status ?? form.payment_status ?? form.paymentStatus ?? null

// //   const isPaid = (form) => {
// //     const info = getAppInfo(form)
// //     const db = (info?.payment_db_status ?? '').toString().trim().toLowerCase()
// //     const status = (getPaymentStatus(form) ?? '').toString().trim().toLowerCase()
// //     return db === 's' || status === 'success'
// //   }

// //   const getPaymentLabel = (form) => getPaymentStatus(form) ?? '—'
=======
// //         setDropdownOpen(false);
// //       }
// //     };
// //     document.addEventListener("mousedown", handleClickOutside);
// //     return () => document.removeEventListener("mousedown", handleClickOutside);
// //   }, []);

// //   const handleClassSelect = (selectedClass) => {
// //     setDropdownOpen(false);
// //     const classId = selectedClass.id ?? selectedClass.class_id;
// //     const classType = getSelectedShift(selectedClass);
// //     const existingForms = buildCompactForms(forms);
// //     clearFormId(classId);
// //     clearApplicationData(classId);
// //     if (classType !== "") {
// //       sessionStorage.setItem(`admission_class_type_${classId}`, classType);
// //     } else {
// //       sessionStorage.removeItem(`admission_class_type_${classId}`);
// //     }
// //     navigate(`/class/${classId}/instructions`, {
// //       state: {
// //         academicYr: selectedClass.academic_yr ?? selectedClass.academicYear,
// //         classType,
// //         existingForms,
// //       },
// //     });
// //   };

// //   const handleLogout = () => {
// //     clearSession();
// //     navigate("/login");
// //   };

// //   const handleEditForm = (form) => {
// //     saveFormId(form.class_id, form.form_id);
// //     navigate(getResumePath(form.class_id));
// //   };

// //   const handlePayForm = (form) => {
// //     if (!isApplicationComplete(form.class_id, form.form_id)) {
// //       toast.error(PAYMENT_INCOMPLETE_MESSAGE, { id: "payment-incomplete" });
// //       return;
// //     }
// //     saveFormId(form.class_id, form.form_id);
// //     navigate(`/class/${form.class_id}/application/payment`);
// //   };

// //   const handleDownloadForm = async (form) => {
// //     try {
// //       const blob = await downloadOnlineFormPdf(form.form_id, narId);
// //       const url = window.URL.createObjectURL(blob);
// //       const link = document.createElement("a");
// //       link.href = url;
// //       link.download = `${form.form_id}.pdf`;
// //       link.click();
// //       window.URL.revokeObjectURL(url);
// //     } catch (err) {
// //       toast.error(getErrorMessage(err, "Could not download the form."));
// //     }
// //   };

// //   const findClassById = (classId) => {
// //     if (classId === undefined || classId === null || classId === "")
// //       return undefined;
// //     const sameId = (c) => String(c.id ?? c.class_id) === String(classId);
// //     return (
// //       classes.find(sameId) ??
// //       userClasses.find(sameId) ??
// //       enquiryClasses.find(sameId)
// //     );
// //   };

// //   const getClassLabel = (classId, form) => {
// //     const match = findClassById(classId);
// //     const rawType = form?.type ?? form?.shift ?? "";
// //     const hasExplicitType = String(rawType ?? "").trim() !== "";
// //     const formattedSuffix = formatShiftSuffix(rawType);
// //     if (match) {
// //       const baseLabel = formatClassLabel({
// //         ...match,
// //         ...(hasExplicitType ? { type: rawType, shift: rawType } : {}),
// //       });
// //       if (hasExplicitType) {
// //         const cleanBase = stripTrailingShift(baseLabel);
// //         return formattedSuffix
// //           ? `${cleanBase} (${formattedSuffix})`
// //           : cleanBase;
// //       }
// //       return baseLabel;
// //     }
// //     const fallbackName = form?.class_name ?? form?.class ?? classId;
// //     if (hasExplicitType && formattedSuffix) {
// //       return `${stripTrailingShift(fallbackName)} (${formattedSuffix})`;
// //     }
// //     return fallbackName;
// //   };

// //   const getEnquiryClassLabel = (enquiry) => {
// //     const match = findClassById(enquiry.class_id);
// //     if (match) return formatClassLabel(match);
// //     return enquiry.class_name ?? enquiry.class ?? "—";
// //   };

// //   const getEnquiryAcademicYear = (enquiry) => {
// //     const direct = enquiry.academic_yr ?? enquiry.academic_year;
// //     if (direct) return direct;
// //     const match = findClassById(enquiry.class_id);
// //     return match?.academic_yr ?? match?.academic_year ?? "—";
// //   };

// //   const getEnquiryClassWithYear = (enquiry) => {
// //     const label = getEnquiryClassLabel(enquiry);
// //     const year = getEnquiryAcademicYear(enquiry);
// //     return year && year !== "—" ? `${label} (${year})` : label;
// //   };

// //   const getEnquiryDate = (enquiry) =>
// //     formatDMY(
// //       enquiry.enquiry_date ?? enquiry.created_at ?? enquiry.date ?? "",
// //     ) || "—";

// //   // const getFullName = (form) => {
// //   //   return [form.first_name, form.mid_name, form.last_name]
// //   //     .filter(Boolean)
// //   //     .join(" ");
// //   // };
// //   const toTitleCase = (value) =>
// //     String(value ?? "")
// //       .trim()
// //       .toLowerCase()
// //       .replace(/\s+/g, " ")
// //       .replace(/\b\w/g, (char) => char.toUpperCase());

// //   const getFullName = (form) => {
// //     const combined = [form.first_name, form.mid_name, form.last_name]
// //       .filter(Boolean)
// //       .join(" ");
// //     return toTitleCase(combined || form.student_name || "");
// //   };

// //   const getEnquiryStudentName = (enquiry) => {
// //     return (
// //       [enquiry.first_name, enquiry.middle_name, enquiry.last_name]
// //         .filter(Boolean)
// //         .join(" ") ||
// //       enquiry.student_name ||
// //       "—"
// //     );
// //   };

// //   const getAppInfo = (form) =>
// //     applications.find((a) => String(a.form_id) === String(form.form_id));

// //   const getPaymentStatus = (form) =>
// //     getAppInfo(form)?.payment_status ??
// //     form.payment_status ??
// //     form.paymentStatus ??
// //     null;

// //   const isPaid = (form) => {
// //     const info = getAppInfo(form);
// //     const db = (info?.payment_db_status ?? "").toString().trim().toLowerCase();
// //     const status = (getPaymentStatus(form) ?? "")
// //       .toString()
// //       .trim()
// //       .toLowerCase();
// //     return db === "s" || status === "success";
// //   };

// //   const getPaymentLabel = (form) => getPaymentStatus(form) ?? "—";

// //   const getInterviewDate = (form) => {
// //     const rawDate =
// //       getAppInfo(form)?.interview_date ?? form.interview_date ?? null;
// //     if (!rawDate) return "No interview scheduled.";
// //     return formatDMY(rawDate) || rawDate;
// //   };

// //   const getInterviewTime = (form) => {
// //     const info = getAppInfo(form);
// //     const from = (info?.interview_time_from ?? form.interview_time_from ?? "")
// //       .toString()
// //       .trim();
// //     const to = (info?.interview_time_to ?? form.interview_time_to ?? "")
// //       .toString()
// //       .trim();

// //     if (from && to) return `${from} - ${to}`;
// //     return from || to || "—";
// //   };
>>>>>>> develop

// //   return (
// //     <div className="min-h-screen bg-page">
// //       <header className="bg-navy sticky top-0 z-40">
// //         <div className="max-w-5xl mx-auto px-4 py-1.5 flex flex-col sm:flex-row items-center justify-between gap-1">
// //           <SchoolIdentity
// //             containerClassName="flex items-center gap-3"
// //             imageClassName="w-9 h-9 bg-white rounded-full object-contain p-0.5 flex-shrink-0"
// //             nameClassName="text-center sm:text-left text-sm sm:text-base font-bold text-white"
// //             subtitleClassName="text-[10px] text-blue-200"
// //           />
// //           <div className="text-center sm:text-right">
<<<<<<< HEAD
// //             <p className="text-xs sm:text-sm text-white">Welcome, {fullName || 'Applicant'}</p>
=======
// //             <p className="text-xs sm:text-sm text-white">
// //               Welcome, {fullName || "Applicant"}
// //             </p>
>>>>>>> develop
// //             <button
// //               onClick={handleLogout}
// //               className="mt-1 text-xs bg-teal-500 text-white font-medium px-3 py-1.5 rounded hover:bg-teal-600"
// //             >
// //               Logout
// //             </button>
// //           </div>
// //         </div>
// //       </header>

// //       <main className="max-w-5xl mx-auto px-4 py-10">
// //         <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
<<<<<<< HEAD
// //           {/* Apply for New Admission card */}
// //           <div className="bg-gradient-to-br from-navy to-navy-light rounded-xl shadow-xl p-6 text-white relative z-30 border-t-4 border-brass transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1] hover:shadow-2xl hover:shadow-navy/50 hover:ring-2 hover:ring-brass" ref={dropdownRef}>
// //             <h2 className="text-lg font-semibold mb-4 text-center tracking-tight">Apply For New Admission</h2>

=======
// //           <div
// //             className="bg-gradient-to-br from-navy to-navy-light rounded-xl shadow-xl p-6 text-white relative z-30 border-t-4 border-brass transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1] hover:shadow-2xl hover:shadow-navy/50 hover:ring-2 hover:ring-brass"
// //             ref={dropdownRef}
// //           >
// //             <h2 className="text-lg font-semibold mb-4 text-center tracking-tight">
// //               Apply For New Admission
// //             </h2>
>>>>>>> develop
// //             <button
// //               type="button"
// //               onClick={() => setDropdownOpen((prev) => !prev)}
// //               disabled={loadingUserClasses}
// //               aria-expanded={dropdownOpen}
<<<<<<< HEAD
// //               className={`w-full flex items-center justify-between rounded-lg px-3 py-2 bg-white text-navy text-sm font-medium transition-all duration-200 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brass disabled:opacity-60 ${dropdownOpen ? 'ring-2 ring-brass' : ''
// //                 }`}
// //             >
// //               {loadingUserClasses ? 'Loading classes...' : 'SELECT CLASS'}
// //               <span className={`text-brass transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`}>▾</span>
// //             </button>

// //             <div
// //               className={`absolute left-6 right-6 mt-2 bg-white rounded-lg shadow-2xl ring-1 ring-black/5 overflow-hidden z-50 text-slate-800 origin-top transition-all duration-200 ease-out motion-reduce:transition-none ${dropdownOpen
// //                   ? 'opacity-100 translate-y-0 scale-100 visible'
// //                   : 'opacity-0 -translate-y-2 scale-95 invisible pointer-events-none'
// //                 }`}
// //             >
// //               {userClasses.length === 0 ? (
// //                 <p className="px-4 py-3 text-sm text-slate-500">No classes available.</p>
// //               ) : (
// //                 userClasses.map((c, i) => (
// //                   <div
// //                     key={`${c.id ?? c.class_id}-${c.type ?? c.shift ?? ''}`}
// //                     className={`transition-all duration-300 ease-out motion-reduce:transition-none ${dropdownOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
// //                       }`}
// //                     style={{ transitionDelay: dropdownOpen ? `${80 + i * 45}ms` : '0ms' }}
=======
// //               className={`w-full flex items-center justify-between rounded-lg px-3 py-2 bg-white text-navy text-sm font-medium transition-all duration-200 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brass disabled:opacity-60 ${
// //                 dropdownOpen ? "ring-2 ring-brass" : ""
// //               }`}
// //             >
// //               {loadingUserClasses ? "Loading classes..." : "SELECT CLASS"}
// //               <span
// //                 className={`text-brass transition-transform duration-300 ${
// //                   dropdownOpen ? "rotate-180" : ""
// //                 }`}
// //               >
// //                 ▾
// //               </span>
// //             </button>
// //             <div
// //               className={`absolute left-6 right-6 mt-2 bg-white rounded-lg shadow-2xl ring-1 ring-black/5 overflow-hidden z-50 text-slate-800 origin-top transition-all duration-200 ease-out motion-reduce:transition-none ${
// //                 dropdownOpen
// //                   ? "opacity-100 translate-y-0 scale-100 visible"
// //                   : "opacity-0 -translate-y-2 scale-95 invisible pointer-events-none"
// //               }`}
// //             >
// //               {userClasses.length === 0 ? (
// //                 <p className="px-4 py-3 text-sm text-slate-500">
// //                   No classes available.
// //                 </p>
// //               ) : (
// //                 userClasses.map((c, i) => (
// //                   <div
// //                     key={`${c.id ?? c.class_id}-${getSelectedShift(c)}`}
// //                     className={`transition-all duration-300 ease-out motion-reduce:transition-none ${
// //                       dropdownOpen
// //                         ? "opacity-100 translate-x-0"
// //                         : "opacity-0 -translate-x-2"
// //                     }`}
// //                     style={{
// //                       transitionDelay: dropdownOpen
// //                         ? `${80 + i * 45}ms`
// //                         : "0ms",
// //                     }}
>>>>>>> develop
// //                   >
// //                     <button
// //                       type="button"
// //                       onClick={() => handleClassSelect(c)}
// //                       className="group relative w-full text-left px-4 py-3 text-sm font-medium border-b border-slate-100 transition-all duration-200 hover:bg-slate-50 hover:pl-6 hover:text-navy"
// //                     >
// //                       <span className="absolute left-0 top-0 h-full w-1 bg-brass scale-y-0 group-hover:scale-y-100 transition-transform duration-200" />
// //                       {formatClassLabel(c)}
// //                     </button>
// //                   </div>
// //                 ))
// //               )}
// //             </div>
// //           </div>

<<<<<<< HEAD
// //           {/* Forms + Enquiries count card */}
=======
>>>>>>> develop
// //           <div className="bg-white rounded-xl shadow-xl p-6 text-center border-t-4 border-brass transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1] hover:shadow-2xl hover:shadow-navy/30 hover:ring-2 hover:ring-brass">
// //             <h2 className="text-lg font-semibold text-navy mb-3">Forms</h2>
// //             <div className="flex items-center justify-center gap-6">
// //               <div>
<<<<<<< HEAD
// //                 <p className="text-3xl font-bold text-brass">{loadingSummary ? '—' : summary.totalFormsRegistered}</p>
=======
// //                 <p className="text-3xl font-bold text-brass">
// //                   {loadingSummary ? "—" : summary.totalFormsRegistered}
// //                 </p>
>>>>>>> develop
// //                 <p className="text-xs text-slate-500 mt-1">Admission Forms</p>
// //               </div>
// //               <div className="w-px h-10 bg-slate-200" />
// //               <div>
<<<<<<< HEAD
// //                 <p className="text-3xl font-bold text-brass">{loadingEnquiries ? '—' : enquiries.length}</p>
=======
// //                 <p className="text-3xl font-bold text-brass">
// //                   {loadingEnquiries ? "—" : enquiries.length}
// //                 </p>
>>>>>>> develop
// //                 <p className="text-xs text-slate-500 mt-1">Enquiries</p>
// //               </div>
// //             </div>
// //           </div>

<<<<<<< HEAD
// //           {/* Admission Enquiry card (replaces Form Fee) */}
// //           <div className="bg-white rounded-xl shadow-xl p-6 text-center flex flex-col items-center justify-center border-t-4 border-brass transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1] hover:shadow-2xl hover:shadow-navy/30 hover:ring-2 hover:ring-brass">
// //             <h2 className="text-lg font-semibold text-navy mb-3">For Admission Request</h2>
=======
// //           <div className="bg-white rounded-xl shadow-xl p-6 text-center flex flex-col items-center justify-center border-t-4 border-brass transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1] hover:shadow-2xl hover:shadow-navy/30 hover:ring-2 hover:ring-brass">
// //             <h2 className="text-lg font-semibold text-navy mb-3">
// //               For Admission Request
// //             </h2>
>>>>>>> develop
// //             <button
// //               type="button"
// //               onClick={() => setShowEnquiry(true)}
// //               className="bg-navy text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[#1E3A5F]"
// //             >
// //               💬 Admission Enquiry
// //             </button>
// //           </div>
// //         </div>

<<<<<<< HEAD
// //         {/* Tabs */}
// //         <div className="flex gap-2 mt-8">
// //           <button
// //             type="button"
// //             onClick={() => setActiveTab('applications')}
// //             className={`px-5 py-2 text-sm font-semibold rounded-t-lg border-t-4 transition-all duration-200 ${activeTab === 'applications'
// //                 ? 'bg-white text-navy shadow border-brass'
// //                 : 'bg-slate-100 text-slate-500 border-transparent hover:bg-white/70 hover:text-navy'
// //               }`}
=======
// //         <div className="flex gap-2 mt-8">
// //           <button
// //             type="button"
// //             onClick={() => setActiveTab("applications")}
// //             className={`px-5 py-2 text-sm font-semibold rounded-t-lg border-t-4 transition-all duration-200 ${
// //               activeTab === "applications"
// //                 ? "bg-white text-navy shadow border-brass"
// //                 : "bg-slate-100 text-slate-500 border-transparent hover:bg-white/70 hover:text-navy"
// //             }`}
>>>>>>> develop
// //           >
// //             Admission Applications
// //           </button>
// //           <button
// //             type="button"
<<<<<<< HEAD
// //             onClick={() => setActiveTab('enquiries')}
// //             className={`px-5 py-2 text-sm font-semibold rounded-t-lg border-t-4 transition-all duration-200 ${activeTab === 'enquiries'
// //                 ? 'bg-white text-navy shadow border-brass'
// //                 : 'bg-slate-100 text-slate-500 border-transparent hover:bg-white/70 hover:text-navy'
// //               }`}
=======
// //             onClick={() => setActiveTab("enquiries")}
// //             className={`px-5 py-2 text-sm font-semibold rounded-t-lg border-t-4 transition-all duration-200 ${
// //               activeTab === "enquiries"
// //                 ? "bg-white text-navy shadow border-brass"
// //                 : "bg-slate-100 text-slate-500 border-transparent hover:bg-white/70 hover:text-navy"
// //             }`}
>>>>>>> develop
// //           >
// //             Enquiries
// //           </button>
// //         </div>

<<<<<<< HEAD
// //         {activeTab === 'applications' && (
// //           <div
// //             className="bg-white rounded-xl shadow-md overflow-auto table-scroll tab-panel"
// //             style={{ maxHeight: 'max(16rem, calc(100dvh - 24rem))' }}
=======
// //         {activeTab === "applications" && (
// //           <div
// //             className="bg-white rounded-xl shadow-md overflow-auto table-scroll tab-panel"
// //             style={{ maxHeight: "max(16rem, calc(100dvh - 24rem))" }}
>>>>>>> develop
// //           >
// //             <table className="w-full text-sm text-left">
// //               <thead className="bg-navy text-white sticky top-0 z-10">
// //                 <tr>
// //                   <th className="px-4 py-3 font-semibold">Form No</th>
// //                   <th className="px-4 py-3 font-semibold">Full Name</th>
// //                   <th className="px-4 py-3 font-semibold">Class</th>
<<<<<<< HEAD
// //                   <th className="px-4 py-3 font-semibold">Application Status</th>
// //                   <th className="px-4 py-3 font-semibold">Interview Date</th>
=======
// //                   <th className="px-4 py-3 font-semibold">
// //                     Application Status
// //                   </th>
// //                   <th className="px-4 py-3 font-semibold">Interview Date</th>
// //                   <th className="px-4 py-3 font-semibold">Interview Time</th>
>>>>>>> develop
// //                   <th className="px-4 py-3 font-semibold">Payment Status</th>
// //                   <th className="px-4 py-3 font-semibold">Payment</th>
// //                   <th className="px-4 py-3 font-semibold">Action</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {loadingForms ? (
// //                   <tr>
<<<<<<< HEAD
// //                     <td colSpan={8} className="px-4 py-6 text-center text-slate-500">
=======
// //                     <td
// //                       colSpan={9}
// //                       className="px-4 py-6 text-center text-slate-500"
// //                     >
>>>>>>> develop
// //                       Loading applications...
// //                     </td>
// //                   </tr>
// //                 ) : forms.length === 0 ? (
// //                   <tr>
<<<<<<< HEAD
// //                     <td colSpan={8} className="px-4 py-6 text-center text-slate-500">
=======
// //                     <td
// //                       colSpan={9}
// //                       className="px-4 py-6 text-center text-slate-500"
// //                     >
>>>>>>> develop
// //                       No admission forms have been submitted yet.
// //                     </td>
// //                   </tr>
// //                 ) : (
// //                   forms.map((form, i) => (
// //                     <tr
// //                       key={form.form_id}
// //                       className="border-t border-slate-100 row-in hover:bg-slate-50 transition-colors"
<<<<<<< HEAD
// //                       style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
// //                     >
// //                       <td className="px-4 py-3">{form.form_id}</td>
// //                       <td className="px-4 py-3">{getFullName(form)}</td>
// //                       <td className="px-4 py-3">{getClassLabel(form.class_id, form)}</td>
// //                       <td className="px-4 py-3">{form.admission_form_status}</td>
// //                       <td className="px-4 py-3">{form.interview_date ?? 'No interview scheduled.'}</td>
// //                       <td className="px-4 py-3">{getPaymentLabel(form)}</td>
// //                       <td className="px-4 py-3">
// //                         {isPaid(form) ? (
// //                           <span className="inline-flex items-center text-green-600" title="Payment completed" aria-label="Payment completed">
// //                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
// //                               <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.7-9.3a1 1 0 00-1.4-1.4L9 10.6 7.7 9.3a1 1 0 00-1.4 1.4l2 2a1 1 0 001.4 0l4-4z" clipRule="evenodd" />
=======
// //                       style={{
// //                         animationDelay: `${Math.min(i, 8) * 40}ms`,
// //                       }}
// //                     >
// //                       <td className="px-4 py-3 text-nowrap">{form.form_id}</td>
// //                       <td className="px-4 py-3 text-nowrap">
// //                         {getFullName(form)}
// //                       </td>
// //                       <td className="px-4 py-3">
// //                         {getClassLabel(form.class_id, form)}
// //                       </td>
// //                       <td className="px-4 py-3">
// //                         {form.admission_form_status}
// //                       </td>
// //                       <td className="px-4 py-3 whitespace-nowrap">
// //                         {getInterviewDate(form)}
// //                       </td>
// //                       <td className="px-4 py-3 whitespace-nowrap">
// //                         {getInterviewTime(form)}
// //                       </td>
// //                       <td className="px-4 py-3">{getPaymentLabel(form)}</td>
// //                       <td className="px-4 py-3">
// //                         {isPaid(form) ? (
// //                           <span
// //                             className="inline-flex items-center text-green-600"
// //                             title="Payment completed"
// //                             aria-label="Payment completed"
// //                           >
// //                             <svg
// //                               xmlns="http://www.w3.org/2000/svg"
// //                               viewBox="0 0 20 20"
// //                               fill="currentColor"
// //                               className="w-5 h-5"
// //                             >
// //                               <path
// //                                 fillRule="evenodd"
// //                                 d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.7-9.3a1 1 0 00-1.4-1.4L9 10.6 7.7 9.3a1 1 0 00-1.4 1.4l2 2a1 1 0 001.4 0l4-4z"
// //                                 clipRule="evenodd"
// //                               />
>>>>>>> develop
// //                             </svg>
// //                           </span>
// //                         ) : (
// //                           (() => {
<<<<<<< HEAD
// //                             const ready = isApplicationComplete(form.class_id, form.form_id)
=======
// //                             const ready = isApplicationComplete(
// //                               form.class_id,
// //                               form.form_id,
// //                             );
>>>>>>> develop
// //                             return (
// //                               <button
// //                                 onClick={() => handlePayForm(form)}
// //                                 aria-disabled={!ready}
<<<<<<< HEAD
// //                                 className={ready ? 'text-teal-600 hover:text-teal-800' : 'text-slate-400 opacity-50 cursor-not-allowed'}
// //                                 title={ready ? 'Payment' : PAYMENT_INCOMPLETE_MESSAGE}
// //                               >
// //                                 💳
// //                               </button>
// //                             )
=======
// //                                 className={
// //                                   ready
// //                                     ? "text-teal-600 hover:text-teal-800"
// //                                     : "text-slate-400 opacity-50 cursor-not-allowed"
// //                                 }
// //                                 title={
// //                                   ready ? "Payment" : PAYMENT_INCOMPLETE_MESSAGE
// //                                 }
// //                               >
// //                                 💳
// //                               </button>
// //                             );
>>>>>>> develop
// //                           })()
// //                         )}
// //                       </td>
// //                       <td className="px-4 py-3">
// //                         {isPaid(form) ? (
// //                           <button
// //                             onClick={() => handleDownloadForm(form)}
// //                             className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-teal-700 transition-colors"
// //                             title="Download"
// //                             aria-label="Download form"
// //                           >
// //                             <FontAwesomeIcon icon={faDownload} />
// //                           </button>
// //                         ) : (
<<<<<<< HEAD
// //                           <button onClick={() => handleEditForm(form)} className="text-blue-600 hover:text-blue-800" title="Edit">
=======
// //                           <button
// //                             onClick={() => handleEditForm(form)}
// //                             className="text-blue-600 hover:text-blue-800"
// //                             title="Edit"
// //                           >
>>>>>>> develop
// //                             ✏️
// //                           </button>
// //                         )}
// //                       </td>
// //                     </tr>
// //                   ))
// //                 )}
// //               </tbody>
// //             </table>
// //           </div>
// //         )}

<<<<<<< HEAD
// //         {activeTab === 'enquiries' && (
// //           <div
// //             className="bg-white rounded-xl shadow-md overflow-auto table-scroll tab-panel"
// //             style={{ maxHeight: 'max(16rem, calc(100dvh - 24rem))' }}
=======
// //         {activeTab === "enquiries" && (
// //           <div
// //             className="bg-white rounded-xl shadow-md overflow-auto table-scroll tab-panel"
// //             style={{ maxHeight: "max(16rem, calc(100dvh - 24rem))" }}
>>>>>>> develop
// //           >
// //             <table className="w-full text-sm text-left">
// //               <thead className="bg-navy text-white sticky top-0 z-10">
// //                 <tr>
// //                   <th className="px-4 py-3 font-semibold">Enquiry No</th>
// //                   <th className="px-4 py-3 font-semibold">Student Name</th>
// //                   <th className="px-4 py-3 font-semibold">Class</th>
// //                   <th className="px-4 py-3 font-semibold">Enquiry Date</th>
// //                   <th className="px-4 py-3 font-semibold">Enquiry Status</th>
// //                   <th className="px-4 py-3 font-semibold">Action</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {loadingEnquiries ? (
// //                   <tr>
<<<<<<< HEAD
// //                     <td colSpan={6} className="px-4 py-6 text-center text-slate-500">
=======
// //                     <td
// //                       colSpan={6}
// //                       className="px-4 py-6 text-center text-slate-500"
// //                     >
>>>>>>> develop
// //                       Loading enquiries...
// //                     </td>
// //                   </tr>
// //                 ) : enquiries.length === 0 ? (
// //                   <tr>
<<<<<<< HEAD
// //                     <td colSpan={6} className="px-4 py-6 text-center text-slate-500">
=======
// //                     <td
// //                       colSpan={6}
// //                       className="px-4 py-6 text-center text-slate-500"
// //                     >
>>>>>>> develop
// //                       No enquiries have been submitted yet.
// //                     </td>
// //                   </tr>
// //                 ) : (
// //                   enquiries.map((enquiry, i) => (
// //                     <tr
// //                       key={enquiry.enquiry_id ?? enquiry.id}
// //                       className="border-t border-slate-100 row-in hover:bg-slate-50 transition-colors"
<<<<<<< HEAD
// //                       style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
// //                     >
// //                       <td className="px-4 py-3">{enquiry.enquiry_number ?? enquiry.enquiry_id ?? enquiry.id}</td>
// //                       <td className="px-4 py-3">{getEnquiryStudentName(enquiry)}</td>
// //                       <td className="px-4 py-3">{getEnquiryClassWithYear(enquiry)}</td>
// //                       <td className="px-4 py-3 whitespace-nowrap">{getEnquiryDate(enquiry)}</td>
// //                       <td className="px-4 py-3">{enquiry.status ?? enquiry.enquiry_status ?? '—'}</td>
=======
// //                       style={{
// //                         animationDelay: `${Math.min(i, 8) * 40}ms`,
// //                       }}
// //                     >
// //                       <td className="px-4 py-3 text-nowrap">
// //                         {enquiry.enquiry_number ??
// //                           enquiry.enquiry_id ??
// //                           enquiry.id}
// //                       </td>
// //                       <td className="px-4 py-3">
// //                         {getEnquiryStudentName(enquiry)}
// //                       </td>
// //                       <td className="px-4 py-3">
// //                         {getEnquiryClassWithYear(enquiry)}
// //                       </td>
// //                       <td className="px-4 py-3 whitespace-nowrap">
// //                         {getEnquiryDate(enquiry)}
// //                       </td>
// //                       <td className="px-4 py-3">
// //                         {enquiry.status ?? enquiry.enquiry_status ?? "—"}
// //                       </td>
>>>>>>> develop
// //                       <td className="px-4 py-3">
// //                         <button
// //                           type="button"
// //                           onClick={() => setViewEnquiry(enquiry)}
// //                           className="text-blue-700 font-medium hover:underline"
// //                         >
// //                           View
// //                         </button>
// //                       </td>
// //                     </tr>
// //                   ))
// //                 )}
// //               </tbody>
// //             </table>
// //           </div>
// //         )}
// //       </main>

// //       {viewEnquiry && (
// //         <EnquiryDetailsModal
// //           enquiry={viewEnquiry}
// //           classLabel={getEnquiryClassLabel(viewEnquiry)}
// //           academicYear={getEnquiryAcademicYear(viewEnquiry)}
// //           onClose={() => setViewEnquiry(null)}
// //         />
// //       )}

// //       {showEnquiry && (
// //         <EnquiryModal
// //           onClose={() => setShowEnquiry(false)}
// //           onSubmitted={() => loadEnquiries(true)}
// //         />
// //       )}
// //     </div>
<<<<<<< HEAD
// //   )
// // }

// // export default Dashboard
// // my code

=======
// //   );
// // }

// // export default Dashboard;
// // upper bala work proper kar rhaa hai bs niche bale mai apan ne anquiry mai button dia hai fill admiision form or rediect kia hai usse direclty admisin form pr prefill karke ok
>>>>>>> develop
// import { useState, useRef, useEffect, useCallback } from "react";
// import { useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";
// import EnquiryModal from "../components/EnquiryModal";
// import EnquiryDetailsModal from "../components/EnquiryDetailsModal";
// import SchoolIdentity from "../components/SchoolIdentity";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faDownload } from "@fortawesome/free-solid-svg-icons";
// import {
//   getClasses,
//   getClassesForUser,
//   getEnquiryClasses,
//   getDashboard,
//   listOnlineForms,
//   downloadOnlineFormPdf,
//   listAdmissionEnquiries,
// } from "../services/applicationService";
// import { getErrorMessage } from "../services/apiHelpers";
// import { getSessionInfo, clearSession } from "../utils/session";
// import { clearFormId, saveFormId } from "../utils/formId";
// import {
//   clearApplicationData,
//   getResumePath,
//   isApplicationComplete,
// } from "../utils/applicationData";
// import { formatClassLabel } from "../utils/classLabel";
// import { formatDMY } from "../utils/validators";

// const PAYMENT_INCOMPLETE_MESSAGE =
//   "Please complete all the required details before proceeding with the payment.";
// const SESSION_EXPIRED_MESSAGE =
//   "Your session has expired. Please log in again.";

// const getSelectedShift = (cls) => {
//   const raw =
//     cls?.type ??
//     cls?.shift ??
//     cls?.class_type ??
//     cls?.shift_id ??
//     cls?.shift_name ??
//     "";
//   return raw === null || raw === undefined ? "" : String(raw).trim();
// };

// const formatShiftSuffix = (typeValue) => {
//   const normalized = String(typeValue ?? "").trim();
//   if (!normalized) return "";
//   if (normalized.toLowerCase() === "any") return "Any";
//   return normalized
//     .toLowerCase()
//     .replace(/\b\w/g, (char) => char.toUpperCase());
// };

// const stripTrailingShift = (label) =>
//   String(label ?? "")
//     .replace(/\s*\([^)]*\)\s*$/, "")
//     .trim();

// const buildCompactForms = (list) =>
//   (Array.isArray(list) ? list : []).map((item) => ({
//     form_id: item.form_id,
//     first_name: item.first_name ?? "",
//     class_id: item.class_id,
//     type: item.type ?? item.shift ?? "",
//   }));

<<<<<<< HEAD
=======
// const isEnquiryApproved = (enquiry) => {
//   const raw = String(enquiry?.status ?? enquiry?.enquiry_status ?? "")
//     .trim()
//     .toLowerCase();
//   return raw === "approved";
// };

// const toTitleCase = (value) =>
//   String(value ?? "")
//     .trim()
//     .toLowerCase()
//     .replace(/\s+/g, " ")
//     .replace(/\b\w/g, (char) => char.toUpperCase());

>>>>>>> develop
// function Dashboard() {
//   const navigate = useNavigate();
//   const [showEnquiry, setShowEnquiry] = useState(false);
//   const [viewEnquiry, setViewEnquiry] = useState(null);
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const dropdownRef = useRef(null);
//   const [activeTab, setActiveTab] = useState("applications");

//   const { fullName, narId, contact } = getSessionInfo();

//   const [classes, setClasses] = useState([]);
//   const [loadingClasses, setLoadingClasses] = useState(true);

//   const [userClasses, setUserClasses] = useState([]);
//   const [loadingUserClasses, setLoadingUserClasses] = useState(true);

//   const [summary, setSummary] = useState({
//     totalFormsRegistered: 0,
//     amountPaid: 0,
//   });
//   const [loadingSummary, setLoadingSummary] = useState(true);

//   const [forms, setForms] = useState([]);
//   const [loadingForms, setLoadingForms] = useState(true);
//   const [applications, setApplications] = useState([]);

//   const [enquiries, setEnquiries] = useState([]);
//   const [loadingEnquiries, setLoadingEnquiries] = useState(true);
//   const [enquiryClasses, setEnquiryClasses] = useState([]);

//   const mountedRef = useRef(true);
//   useEffect(() => {
//     mountedRef.current = true;
//     return () => {
//       mountedRef.current = false;
//     };
//   }, []);

//   const loadClasses = useCallback(async () => {
//     try {
//       const result = await getClasses();
//       const list = result.data ?? result;
//       if (mountedRef.current) setClasses(Array.isArray(list) ? list : []);
//     } catch (err) {
//       if (mountedRef.current)
//         toast.error(getErrorMessage(err, "Could not load classes."));
//     } finally {
//       if (mountedRef.current) setLoadingClasses(false);
//     }
//   }, []);

//   const loadUserClasses = useCallback(async () => {
//     if (!narId) return;
//     try {
//       const result = await getClassesForUser(narId);
//       const list = result.data ?? result;
//       if (mountedRef.current) setUserClasses(Array.isArray(list) ? list : []);
//     } catch (err) {
//       if (mountedRef.current)
//         toast.error(getErrorMessage(err, "Could not load classes."));
//     } finally {
//       if (mountedRef.current) setLoadingUserClasses(false);
//     }
//   }, [narId]);

//   const loadSummary = useCallback(
//     async (silent = false) => {
//       if (!narId) return;
//       try {
//         const result = await getDashboard(narId);
//         const data = result.data ?? result;
//         if (mountedRef.current && data) {
//           setSummary({
//             totalFormsRegistered: data.forms_count ?? 0,
//             amountPaid: data.amount_paid ?? 0,
//           });
//           setApplications(
//             Array.isArray(data.applications) ? data.applications : [],
//           );
//         }
//       } catch (err) {
//         if (mountedRef.current && !silent)
//           toast.error(
//             getErrorMessage(err, "Could not load dashboard summary."),
//           );
//       } finally {
//         if (mountedRef.current) setLoadingSummary(false);
//       }
//     },
//     [narId],
//   );

//   const loadForms = useCallback(
//     async (silent = false) => {
//       try {
//         if (!narId) return;
//         const result = await listOnlineForms({ nar_id: narId });
//         const list = result.data ?? result;
//         const safeList = Array.isArray(list) ? list : [];
<<<<<<< HEAD

//         if (mountedRef.current) setForms(safeList);

=======
//         if (mountedRef.current) setForms(safeList);
>>>>>>> develop
//         try {
//           sessionStorage.setItem(
//             `existing_admission_forms_${narId}`,
//             JSON.stringify(buildCompactForms(safeList)),
//           );
//         } catch {
<<<<<<< HEAD
//           // Ignore storage quota / privacy mode errors
=======
//           // Ignore storage errors
>>>>>>> develop
//         }
//       } catch (err) {
//         if (mountedRef.current && !silent)
//           toast.error(
//             getErrorMessage(err, "Could not load your applications."),
//           );
//       } finally {
//         if (mountedRef.current) setLoadingForms(false);
//       }
//     },
//     [narId],
//   );

//   const loadEnquiries = useCallback(
//     async (silent = false) => {
//       if (!narId) return;
//       try {
//         const result = await listAdmissionEnquiries({ nar_id: narId, contact });
//         const d = result?.data;
//         const list = Array.isArray(d) ? d : (d?.enquiries ?? d?.data ?? []);
//         if (mountedRef.current) setEnquiries(Array.isArray(list) ? list : []);
//       } catch (err) {
//         if (mountedRef.current && !silent)
//           toast.error(getErrorMessage(err, "Could not load enquiries."));
//       } finally {
//         if (mountedRef.current) setLoadingEnquiries(false);
//       }
//     },
//     [narId, contact],
//   );

//   const refreshCounts = useCallback(
//     (silent = false) => {
//       loadSummary(silent);
//       loadForms(silent);
//       loadEnquiries(silent);
//     },
//     [loadSummary, loadForms, loadEnquiries],
//   );

//   useEffect(() => {
//     if (!narId) {
//       toast.error(SESSION_EXPIRED_MESSAGE, { id: "session-expired" });
//       navigate("/login", { replace: true });
//       return;
//     }

//     loadClasses();
//     loadUserClasses();
//     refreshCounts(false);
//     getEnquiryClasses()
//       .then((r) => {
//         const list = r?.data?.classes ?? [];
//         if (mountedRef.current)
//           setEnquiryClasses(Array.isArray(list) ? list : []);
//       })
//       .catch(() => {});
//   }, [loadClasses, loadUserClasses, navigate, narId, refreshCounts]);

//   useEffect(() => {
//     const onVisible = () => {
//       if (document.visibilityState === "visible") refreshCounts(true);
//     };
//     document.addEventListener("visibilitychange", onVisible);
//     return () => document.removeEventListener("visibilitychange", onVisible);
//   }, [refreshCounts]);

//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//         setDropdownOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const findClassById = (classId) => {
//     if (classId === undefined || classId === null || classId === "")
//       return undefined;
//     const sameId = (c) => String(c.id ?? c.class_id) === String(classId);
//     return (
//       classes.find(sameId) ??
//       userClasses.find(sameId) ??
//       enquiryClasses.find(sameId)
//     );
//   };

//   const handleClassSelect = (selectedClass) => {
//     setDropdownOpen(false);
//     const classId = selectedClass.id ?? selectedClass.class_id;
//     const classType = getSelectedShift(selectedClass);
//     const existingForms = buildCompactForms(forms);

//     clearFormId(classId);
//     clearApplicationData(classId);
//     sessionStorage.removeItem(`prefill_enquiry_${classId}`);

//     if (classType !== "") {
//       sessionStorage.setItem(`admission_class_type_${classId}`, classType);
//     } else {
//       sessionStorage.removeItem(`admission_class_type_${classId}`);
//     }

//     navigate(`/class/${classId}/instructions`, {
//       state: {
//         academicYr: selectedClass.academic_yr ?? selectedClass.academicYear,
//         classType,
//         existingForms,
<<<<<<< HEAD
=======
//       },
//     });
//   };

//   const handleApplyFromEnquiry = (enquiry) => {
//     const classId = enquiry.class_id ?? enquiry.classId;
//     if (!classId) {
//       toast.error("Class information is missing for this enquiry.");
//       return;
//     }

//     const matchedClass = findClassById(classId);
//     const enquiryType = getSelectedShift(enquiry);
//     const existingForms = buildCompactForms(forms);

//     clearFormId(classId);
//     clearApplicationData(classId);

//     if (enquiryType !== "") {
//       sessionStorage.setItem(`admission_class_type_${classId}`, enquiryType);
//     } else {
//       sessionStorage.removeItem(`admission_class_type_${classId}`);
//     }

//     try {
//       sessionStorage.setItem(
//         `prefill_enquiry_${classId}`,
//         JSON.stringify({
//           ...enquiry,
//           class_id: classId,
//           type: enquiryType,
//         }),
//       );
//     } catch {
//       // Ignore storage errors
//     }

//     navigate(`/class/${classId}/application/student`, {
//       state: {
//         academicYr:
//           enquiry.academic_yr ??
//           enquiry.academic_year ??
//           matchedClass?.academic_yr ??
//           matchedClass?.academicYear,
//         classId,
//         classType: enquiryType,
//         enquiryType,
//         existingForms,
//         enquiry: {
//           ...enquiry,
//           class_id: classId,
//           type: enquiryType,
//         },
//         fromEnquiry: true,
>>>>>>> develop
//       },
//     });
//   };

//   const handleLogout = () => {
//     clearSession();
//     navigate("/login");
//   };

//   const handleEditForm = (form) => {
//     saveFormId(form.class_id, form.form_id);
//     navigate(getResumePath(form.class_id));
//   };

//   const handlePayForm = (form) => {
//     if (!isApplicationComplete(form.class_id, form.form_id)) {
//       toast.error(PAYMENT_INCOMPLETE_MESSAGE, { id: "payment-incomplete" });
//       return;
//     }
//     saveFormId(form.class_id, form.form_id);
//     navigate(`/class/${form.class_id}/application/payment`);
//   };

//   const handleDownloadForm = async (form) => {
//     try {
//       const blob = await downloadOnlineFormPdf(form.form_id, narId);
//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement("a");
//       link.href = url;
//       link.download = `${form.form_id}.pdf`;
//       link.click();
//       window.URL.revokeObjectURL(url);
//     } catch (err) {
//       toast.error(getErrorMessage(err, "Could not download the form."));
//     }
//   };

<<<<<<< HEAD
//   const findClassById = (classId) => {
//     if (classId === undefined || classId === null || classId === "")
//       return undefined;
//     const sameId = (c) => String(c.id ?? c.class_id) === String(classId);
//     return (
//       classes.find(sameId) ??
//       userClasses.find(sameId) ??
//       enquiryClasses.find(sameId)
//     );
//   };

=======
>>>>>>> develop
//   const getClassLabel = (classId, form) => {
//     const match = findClassById(classId);
//     const rawType = form?.type ?? form?.shift ?? "";
//     const hasExplicitType = String(rawType ?? "").trim() !== "";
//     const formattedSuffix = formatShiftSuffix(rawType);

//     if (match) {
//       const baseLabel = formatClassLabel({
//         ...match,
//         ...(hasExplicitType ? { type: rawType, shift: rawType } : {}),
//       });
//       if (hasExplicitType) {
//         const cleanBase = stripTrailingShift(baseLabel);
//         return formattedSuffix
//           ? `${cleanBase} (${formattedSuffix})`
//           : cleanBase;
//       }
//       return baseLabel;
//     }

//     const fallbackName = form?.class_name ?? form?.class ?? classId;
//     if (hasExplicitType && formattedSuffix) {
//       return `${stripTrailingShift(fallbackName)} (${formattedSuffix})`;
//     }
//     return fallbackName;
//   };

//   const getEnquiryClassLabel = (enquiry) => {
//     const match = findClassById(enquiry.class_id);
//     if (match) return formatClassLabel(match);
//     return enquiry.class_name ?? enquiry.class ?? "—";
//   };

//   const getEnquiryAcademicYear = (enquiry) => {
//     const direct = enquiry.academic_yr ?? enquiry.academic_year;
//     if (direct) return direct;
//     const match = findClassById(enquiry.class_id);
//     return match?.academic_yr ?? match?.academic_year ?? "—";
//   };

//   const getEnquiryClassWithYear = (enquiry) => {
//     const label = getEnquiryClassLabel(enquiry);
//     const year = getEnquiryAcademicYear(enquiry);
//     return year && year !== "—" ? `${label} (${year})` : label;
//   };

//   const getEnquiryDate = (enquiry) =>
//     formatDMY(
//       enquiry.enquiry_date ?? enquiry.created_at ?? enquiry.date ?? "",
//     ) || "—";

//   const getFullName = (form) => {
//     const combined = [form.first_name, form.mid_name, form.last_name]
//       .filter(Boolean)
//       .join(" ");
//     return toTitleCase(combined || form.student_name || "");
//   };

//   const getEnquiryStudentName = (enquiry) =>
//     [enquiry.first_name, enquiry.middle_name, enquiry.last_name]
//       .filter(Boolean)
//       .join(" ") ||
//     enquiry.student_name ||
//     "—";

//   const getAppInfo = (form) =>
//     applications.find((a) => String(a.form_id) === String(form.form_id));

//   const getPaymentStatus = (form) =>
//     getAppInfo(form)?.payment_status ??
//     form.payment_status ??
//     form.paymentStatus ??
//     null;

//   const isPaid = (form) => {
//     const info = getAppInfo(form);
//     const db = (info?.payment_db_status ?? "").toString().trim().toLowerCase();
//     const status = (getPaymentStatus(form) ?? "")
//       .toString()
//       .trim()
//       .toLowerCase();
//     return db === "s" || status === "success";
//   };

//   const getPaymentLabel = (form) => getPaymentStatus(form) ?? "—";

//   const getInterviewDate = (form) => {
//     const rawDate =
//       getAppInfo(form)?.interview_date ?? form.interview_date ?? null;
//     if (!rawDate) return "No interview scheduled.";
//     return formatDMY(rawDate) || rawDate;
//   };

//   const getInterviewTime = (form) => {
//     const info = getAppInfo(form);
//     const from = (info?.interview_time_from ?? form.interview_time_from ?? "")
//       .toString()
//       .trim();
//     const to = (info?.interview_time_to ?? form.interview_time_to ?? "")
//       .toString()
//       .trim();
//     if (from && to) return `${from} - ${to}`;
//     return from || to || "—";
//   };

//   return (
//     <div className="min-h-screen bg-page">
//       <header className="bg-navy sticky top-0 z-40">
//         <div className="max-w-5xl mx-auto px-4 py-1.5 flex flex-col sm:flex-row items-center justify-between gap-1">
//           <SchoolIdentity
//             containerClassName="flex items-center gap-3"
//             imageClassName="w-9 h-9 bg-white rounded-full object-contain p-0.5 flex-shrink-0"
//             nameClassName="text-center sm:text-left text-sm sm:text-base font-bold text-white"
//             subtitleClassName="text-[10px] text-blue-200"
//           />
//           <div className="text-center sm:text-right">
//             <p className="text-xs sm:text-sm text-white">
//               Welcome, {fullName || "Applicant"}
//             </p>
//             <button
//               onClick={handleLogout}
//               className="mt-1 text-xs bg-teal-500 text-white font-medium px-3 py-1.5 rounded hover:bg-teal-600"
//             >
//               Logout
//             </button>
//           </div>
//         </div>
//       </header>

//       <main className="max-w-5xl mx-auto px-4 py-10">
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
//           <div
//             className="bg-gradient-to-br from-navy to-navy-light rounded-xl shadow-xl p-6 text-white relative z-30 border-t-4 border-brass transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1] hover:shadow-2xl hover:shadow-navy/50 hover:ring-2 hover:ring-brass"
//             ref={dropdownRef}
//           >
//             <h2 className="text-lg font-semibold mb-4 text-center tracking-tight">
//               Apply For New Admission
//             </h2>
//             <button
//               type="button"
//               onClick={() => setDropdownOpen((prev) => !prev)}
//               disabled={loadingUserClasses}
//               aria-expanded={dropdownOpen}
//               className={`w-full flex items-center justify-between rounded-lg px-3 py-2 bg-white text-navy text-sm font-medium transition-all duration-200 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brass disabled:opacity-60 ${
//                 dropdownOpen ? "ring-2 ring-brass" : ""
//               }`}
//             >
//               {loadingUserClasses ? "Loading classes..." : "SELECT CLASS"}
//               <span
//                 className={`text-brass transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`}
//               >
//                 ▾
//               </span>
//             </button>
//             <div
//               className={`absolute left-6 right-6 mt-2 bg-white rounded-lg shadow-2xl ring-1 ring-black/5 overflow-hidden z-50 text-slate-800 origin-top transition-all duration-200 ease-out motion-reduce:transition-none ${
//                 dropdownOpen
//                   ? "opacity-100 translate-y-0 scale-100 visible"
//                   : "opacity-0 -translate-y-2 scale-95 invisible pointer-events-none"
//               }`}
//             >
//               {userClasses.length === 0 ? (
//                 <p className="px-4 py-3 text-sm text-slate-500">
//                   No classes available.
//                 </p>
//               ) : (
//                 userClasses.map((c, i) => (
//                   <div
//                     key={`${c.id ?? c.class_id}-${getSelectedShift(c)}`}
//                     className={`transition-all duration-300 ease-out motion-reduce:transition-none ${
//                       dropdownOpen
//                         ? "opacity-100 translate-x-0"
//                         : "opacity-0 -translate-x-2"
//                     }`}
//                     style={{
//                       transitionDelay: dropdownOpen
//                         ? `${80 + i * 45}ms`
//                         : "0ms",
//                     }}
//                   >
//                     <button
//                       type="button"
//                       onClick={() => handleClassSelect(c)}
//                       className="group relative w-full text-left px-4 py-3 text-sm font-medium border-b border-slate-100 transition-all duration-200 hover:bg-slate-50 hover:pl-6 hover:text-navy"
//                     >
//                       <span className="absolute left-0 top-0 h-full w-1 bg-brass scale-y-0 group-hover:scale-y-100 transition-transform duration-200" />
//                       {formatClassLabel(c)}
//                     </button>
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-xl p-6 text-center border-t-4 border-brass transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1] hover:shadow-2xl hover:shadow-navy/30 hover:ring-2 hover:ring-brass">
//             <h2 className="text-lg font-semibold text-navy mb-3">Forms</h2>
//             <div className="flex items-center justify-center gap-6">
//               <div>
//                 <p className="text-3xl font-bold text-brass">
//                   {loadingSummary ? "—" : summary.totalFormsRegistered}
//                 </p>
//                 <p className="text-xs text-slate-500 mt-1">Admission Forms</p>
//               </div>
//               <div className="w-px h-10 bg-slate-200" />
//               <div>
//                 <p className="text-3xl font-bold text-brass">
//                   {loadingEnquiries ? "—" : enquiries.length}
//                 </p>
//                 <p className="text-xs text-slate-500 mt-1">Enquiries</p>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-xl p-6 text-center flex flex-col items-center justify-center border-t-4 border-brass transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1] hover:shadow-2xl hover:shadow-navy/30 hover:ring-2 hover:ring-brass">
//             <h2 className="text-lg font-semibold text-navy mb-3">
//               For Admission Request
//             </h2>
//             <button
//               type="button"
//               onClick={() => setShowEnquiry(true)}
//               className="bg-navy text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[#1E3A5F]"
//             >
//               💬 Admission Enquiry
//             </button>
//           </div>
//         </div>

//         <div className="flex gap-2 mt-8">
//           <button
//             type="button"
//             onClick={() => setActiveTab("applications")}
//             className={`px-5 py-2 text-sm font-semibold rounded-t-lg border-t-4 transition-all duration-200 ${
//               activeTab === "applications"
//                 ? "bg-white text-navy shadow border-brass"
//                 : "bg-slate-100 text-slate-500 border-transparent hover:bg-white/70 hover:text-navy"
//             }`}
//           >
//             Admission Applications
//           </button>
//           <button
//             type="button"
//             onClick={() => setActiveTab("enquiries")}
//             className={`px-5 py-2 text-sm font-semibold rounded-t-lg border-t-4 transition-all duration-200 ${
//               activeTab === "enquiries"
//                 ? "bg-white text-navy shadow border-brass"
//                 : "bg-slate-100 text-slate-500 border-transparent hover:bg-white/70 hover:text-navy"
//             }`}
//           >
//             Enquiries
//           </button>
//         </div>

//         {activeTab === "applications" && (
//           <div
//             className="bg-white rounded-xl shadow-md overflow-auto table-scroll tab-panel"
//             style={{ maxHeight: "max(16rem, calc(100dvh - 24rem))" }}
//           >
//             <table className="w-full text-sm text-left">
//               <thead className="bg-navy text-white sticky top-0 z-10">
//                 <tr>
//                   <th className="px-4 py-3 font-semibold">Form No</th>
//                   <th className="px-4 py-3 font-semibold">Full Name</th>
//                   <th className="px-4 py-3 font-semibold">Class</th>
//                   <th className="px-4 py-3 font-semibold">
//                     Application Status
//                   </th>
//                   <th className="px-4 py-3 font-semibold">Interview Date</th>
//                   <th className="px-4 py-3 font-semibold">Interview Time</th>
//                   <th className="px-4 py-3 font-semibold">Payment Status</th>
//                   <th className="px-4 py-3 font-semibold">Payment</th>
//                   <th className="px-4 py-3 font-semibold">Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {loadingForms ? (
//                   <tr>
//                     <td
//                       colSpan={9}
//                       className="px-4 py-6 text-center text-slate-500"
//                     >
//                       Loading applications...
//                     </td>
//                   </tr>
//                 ) : forms.length === 0 ? (
//                   <tr>
//                     <td
//                       colSpan={9}
//                       className="px-4 py-6 text-center text-slate-500"
//                     >
//                       No admission forms have been submitted yet.
//                     </td>
//                   </tr>
//                 ) : (
//                   forms.map((form, i) => (
//                     <tr
//                       key={form.form_id}
//                       className="border-t border-slate-100 row-in hover:bg-slate-50 transition-colors"
//                       style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
//                     >
//                       <td className="px-4 py-3 text-nowrap">{form.form_id}</td>
//                       <td className="px-4 py-3 text-nowrap">
//                         {getFullName(form)}
//                       </td>
//                       <td className="px-4 py-3">
//                         {getClassLabel(form.class_id, form)}
//                       </td>
//                       <td className="px-4 py-3">
//                         {form.admission_form_status}
//                       </td>
//                       <td className="px-4 py-3 whitespace-nowrap">
//                         {getInterviewDate(form)}
//                       </td>
//                       <td className="px-4 py-3 whitespace-nowrap">
//                         {getInterviewTime(form)}
//                       </td>
//                       <td className="px-4 py-3">{getPaymentLabel(form)}</td>
//                       <td className="px-4 py-3">
//                         {isPaid(form) ? (
//                           <span
//                             className="inline-flex items-center text-green-600"
//                             title="Payment completed"
//                             aria-label="Payment completed"
//                           >
//                             <svg
//                               xmlns="http://www.w3.org/2000/svg"
//                               viewBox="0 0 20 20"
//                               fill="currentColor"
//                               className="w-5 h-5"
//                             >
//                               <path
//                                 fillRule="evenodd"
//                                 d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.7-9.3a1 1 0 00-1.4-1.4L9 10.6 7.7 9.3a1 1 0 00-1.4 1.4l2 2a1 1 0 001.4 0l4-4z"
//                                 clipRule="evenodd"
//                               />
//                             </svg>
//                           </span>
//                         ) : (
//                           (() => {
//                             const ready = isApplicationComplete(
//                               form.class_id,
//                               form.form_id,
//                             );
//                             return (
//                               <button
//                                 onClick={() => handlePayForm(form)}
//                                 aria-disabled={!ready}
//                                 className={
//                                   ready
//                                     ? "text-teal-600 hover:text-teal-800"
//                                     : "text-slate-400 opacity-50 cursor-not-allowed"
//                                 }
//                                 title={
//                                   ready ? "Payment" : PAYMENT_INCOMPLETE_MESSAGE
//                                 }
//                               >
//                                 💳
//                               </button>
//                             );
//                           })()
//                         )}
//                       </td>
//                       <td className="px-4 py-3">
//                         {isPaid(form) ? (
//                           <button
//                             onClick={() => handleDownloadForm(form)}
//                             className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-teal-700 transition-colors"
//                             title="Download"
//                             aria-label="Download form"
//                           >
//                             <FontAwesomeIcon icon={faDownload} />
//                           </button>
//                         ) : (
//                           <button
//                             onClick={() => handleEditForm(form)}
//                             className="text-blue-600 hover:text-blue-800"
//                             title="Edit"
//                           >
//                             ✏️
//                           </button>
//                         )}
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         )}

//         {activeTab === "enquiries" && (
//           <div
//             className="bg-white rounded-xl shadow-md overflow-auto table-scroll tab-panel"
//             style={{ maxHeight: "max(16rem, calc(100dvh - 24rem))" }}
//           >
//             <table className="w-full text-sm text-left">
//               <thead className="bg-navy text-white sticky top-0 z-10">
//                 <tr>
//                   <th className="px-4 py-3 font-semibold">Enquiry No</th>
//                   <th className="px-4 py-3 font-semibold">Student Name</th>
//                   <th className="px-4 py-3 font-semibold">Class</th>
//                   <th className="px-4 py-3 font-semibold">Enquiry Date</th>
//                   <th className="px-4 py-3 font-semibold">Enquiry Status</th>
//                   <th className="px-4 py-3 font-semibold">Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {loadingEnquiries ? (
//                   <tr>
//                     <td
//                       colSpan={6}
//                       className="px-4 py-6 text-center text-slate-500"
//                     >
//                       Loading enquiries...
//                     </td>
//                   </tr>
//                 ) : enquiries.length === 0 ? (
//                   <tr>
//                     <td
//                       colSpan={6}
//                       className="px-4 py-6 text-center text-slate-500"
//                     >
//                       No enquiries have been submitted yet.
//                     </td>
//                   </tr>
//                 ) : (
//                   enquiries.map((enquiry, i) => (
//                     <tr
//                       key={enquiry.enquiry_id ?? enquiry.id}
//                       className="border-t border-slate-100 row-in hover:bg-slate-50 transition-colors"
//                       style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
//                     >
//                       <td className="px-4 py-3">
//                         {enquiry.enquiry_number ??
//                           enquiry.enquiry_id ??
//                           enquiry.id}
//                       </td>
//                       <td className="px-4 py-3">
//                         {getEnquiryStudentName(enquiry)}
//                       </td>
//                       <td className="px-4 py-3">
//                         {getEnquiryClassWithYear(enquiry)}
//                       </td>
//                       <td className="px-4 py-3 whitespace-nowrap">
//                         {getEnquiryDate(enquiry)}
//                       </td>
//                       <td className="px-4 py-3">
//                         {enquiry.status ?? enquiry.enquiry_status ?? "—"}
//                       </td>
//                       <td className="px-4 py-3 whitespace-nowrap space-x-3">
//                         <button
//                           type="button"
//                           onClick={() => setViewEnquiry(enquiry)}
//                           className="text-blue-700 font-medium hover:underline"
//                         >
//                           View
//                         </button>
//                         {isEnquiryApproved(enquiry) && (
//                           <button
//                             type="button"
//                             onClick={() => handleApplyFromEnquiry(enquiry)}
//                             className="bg-teal-600 text-white text-xs font-medium px-3 py-1.5 rounded-md hover:bg-teal-700 transition-colors"
//                           >
//                             Fill Form
//                           </button>
//                         )}
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </main>

//       {viewEnquiry && (
//         <EnquiryDetailsModal
//           enquiry={viewEnquiry}
//           classLabel={getEnquiryClassLabel(viewEnquiry)}
//           academicYear={getEnquiryAcademicYear(viewEnquiry)}
//           onClose={() => setViewEnquiry(null)}
//         />
//       )}

//       {showEnquiry && (
//         <EnquiryModal
//           onClose={() => setShowEnquiry(false)}
//           onSubmitted={() => loadEnquiries(true)}
//         />
//       )}
//     </div>
//   );
// }

// export default Dashboard;
<<<<<<< HEAD
// upper bala perfect hai bs niche bale mai interview date and time add kia hai
=======
>>>>>>> develop
import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import EnquiryModal from "../components/EnquiryModal";
import EnquiryDetailsModal from "../components/EnquiryDetailsModal";
import SchoolIdentity from "../components/SchoolIdentity";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
<<<<<<< HEAD
import { faDownload } from "@fortawesome/free-solid-svg-icons";
=======
import { faDownload, faFilePen } from "@fortawesome/free-solid-svg-icons";
>>>>>>> develop
import {
  getClasses,
  getClassesForUser,
  getEnquiryClasses,
  getDashboard,
  listOnlineForms,
  downloadOnlineFormPdf,
  listAdmissionEnquiries,
} from "../services/applicationService";
import { getErrorMessage } from "../services/apiHelpers";
import { getSessionInfo, clearSession } from "../utils/session";
import { clearFormId, saveFormId } from "../utils/formId";
import {
  clearApplicationData,
  getResumePath,
  isApplicationComplete,
} from "../utils/applicationData";
import { formatClassLabel } from "../utils/classLabel";
import { formatDMY } from "../utils/validators";

const PAYMENT_INCOMPLETE_MESSAGE =
  "Please complete all the required details before proceeding with the payment.";
const SESSION_EXPIRED_MESSAGE =
  "Your session has expired. Please log in again.";

const getSelectedShift = (cls) => {
  const raw =
    cls?.type ??
    cls?.shift ??
    cls?.class_type ??
    cls?.shift_id ??
    cls?.shift_name ??
    "";
  return raw === null || raw === undefined ? "" : String(raw).trim();
};

const formatShiftSuffix = (typeValue) => {
  const normalized = String(typeValue ?? "").trim();
  if (!normalized) return "";
  if (normalized.toLowerCase() === "any") return "Any";
  return normalized
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const stripTrailingShift = (label) =>
  String(label ?? "")
    .replace(/\s*\([^)]*\)\s*$/, "")
    .trim();

const buildCompactForms = (list) =>
  (Array.isArray(list) ? list : []).map((item) => ({
    form_id: item.form_id,
    first_name: item.first_name ?? "",
<<<<<<< HEAD
    class_id: item.class_id,
    type: item.type ?? item.shift ?? "",
  }));

=======
    last_name: item.last_name ?? item.mid_name ?? "",
    class_id: item.class_id,
    class_name: item.class_name ?? item.class ?? "",
    type: item.type ?? item.shift ?? item.class_type ?? "",
  }));

const isEnquiryApproved = (enquiry) => {
  const raw = String(enquiry?.status ?? enquiry?.enquiry_status ?? "")
    .trim()
    .toLowerCase();
  return raw === "approved";
};

const toTitleCase = (value) =>
  String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

>>>>>>> develop
function Dashboard() {
  const navigate = useNavigate();
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [viewEnquiry, setViewEnquiry] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [activeTab, setActiveTab] = useState("applications");
  const { fullName, narId, contact } = getSessionInfo();
  const [classes, setClasses] = useState([]);
  const [loadingClasses, setLoadingClasses] = useState(true);
  const [userClasses, setUserClasses] = useState([]);
  const [loadingUserClasses, setLoadingUserClasses] = useState(true);
  const [summary, setSummary] = useState({
    totalFormsRegistered: 0,
    amountPaid: 0,
  });
  const [loadingSummary, setLoadingSummary] = useState(true);
  const [forms, setForms] = useState([]);
  const [loadingForms, setLoadingForms] = useState(true);
  const [applications, setApplications] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(true);
  const [enquiryClasses, setEnquiryClasses] = useState([]);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const loadClasses = useCallback(async () => {
    try {
      const result = await getClasses();
      const list = result.data ?? result;
      if (mountedRef.current) setClasses(Array.isArray(list) ? list : []);
    } catch (err) {
      if (mountedRef.current)
        toast.error(getErrorMessage(err, "Could not load classes."));
    } finally {
      if (mountedRef.current) setLoadingClasses(false);
    }
  }, []);

  const loadUserClasses = useCallback(async () => {
    if (!narId) return;
    try {
      const result = await getClassesForUser(narId);
      const list = result.data ?? result;
      if (mountedRef.current) setUserClasses(Array.isArray(list) ? list : []);
    } catch (err) {
      if (mountedRef.current)
        toast.error(getErrorMessage(err, "Could not load classes."));
    } finally {
      if (mountedRef.current) setLoadingUserClasses(false);
    }
  }, [narId]);

  const loadSummary = useCallback(
    async (silent = false) => {
      if (!narId) return;
      try {
        const result = await getDashboard(narId);
        const data = result.data ?? result;
        if (mountedRef.current && data) {
          setSummary({
            totalFormsRegistered: data.forms_count ?? 0,
            amountPaid: data.amount_paid ?? 0,
          });
          setApplications(
            Array.isArray(data.applications) ? data.applications : [],
          );
        }
      } catch (err) {
        if (mountedRef.current && !silent)
          toast.error(
            getErrorMessage(err, "Could not load dashboard summary."),
          );
      } finally {
        if (mountedRef.current) setLoadingSummary(false);
      }
    },
    [narId],
  );

  const loadForms = useCallback(
    async (silent = false) => {
      try {
        if (!narId) return;
        const result = await listOnlineForms({ nar_id: narId });
        const list = result.data ?? result;
        const safeList = Array.isArray(list) ? list : [];
        if (mountedRef.current) setForms(safeList);
        try {
          sessionStorage.setItem(
            `existing_admission_forms_${narId}`,
            JSON.stringify(buildCompactForms(safeList)),
          );
        } catch {
<<<<<<< HEAD
          // Ignore storage quota / privacy mode errors
=======
          // Ignore storage errors
>>>>>>> develop
        }
      } catch (err) {
        if (mountedRef.current && !silent)
          toast.error(
            getErrorMessage(err, "Could not load your applications."),
          );
      } finally {
        if (mountedRef.current) setLoadingForms(false);
      }
    },
    [narId],
  );

  const loadEnquiries = useCallback(
    async (silent = false) => {
      if (!narId) return;
      try {
        const result = await listAdmissionEnquiries({ nar_id: narId, contact });
        const d = result?.data;
        const list = Array.isArray(d) ? d : (d?.enquiries ?? d?.data ?? []);
        if (mountedRef.current) setEnquiries(Array.isArray(list) ? list : []);
      } catch (err) {
        if (mountedRef.current && !silent)
          toast.error(getErrorMessage(err, "Could not load enquiries."));
      } finally {
        if (mountedRef.current) setLoadingEnquiries(false);
      }
    },
    [narId, contact],
  );

  const refreshCounts = useCallback(
    (silent = false) => {
      loadSummary(silent);
      loadForms(silent);
      loadEnquiries(silent);
    },
    [loadSummary, loadForms, loadEnquiries],
  );

  useEffect(() => {
    if (!narId) {
      toast.error(SESSION_EXPIRED_MESSAGE, { id: "session-expired" });
      navigate("/login", { replace: true });
      return;
    }
    loadClasses();
    loadUserClasses();
    refreshCounts(false);
    getEnquiryClasses()
      .then((r) => {
        const list = r?.data?.classes ?? [];
        if (mountedRef.current)
          setEnquiryClasses(Array.isArray(list) ? list : []);
      })
      .catch(() => {});
  }, [loadClasses, loadUserClasses, navigate, narId, refreshCounts]);

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") refreshCounts(true);
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [refreshCounts]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

<<<<<<< HEAD
=======
  const findClassById = (classId) => {
    if (classId === undefined || classId === null || classId === "")
      return undefined;
    const sameId = (c) => String(c.id ?? c.class_id) === String(classId);
    return (
      classes.find(sameId) ??
      userClasses.find(sameId) ??
      enquiryClasses.find(sameId)
    );
  };

>>>>>>> develop
  const handleClassSelect = (selectedClass) => {
    setDropdownOpen(false);
    const classId = selectedClass.id ?? selectedClass.class_id;
    const classType = getSelectedShift(selectedClass);
    const existingForms = buildCompactForms(forms);
    clearFormId(classId);
    clearApplicationData(classId);
<<<<<<< HEAD
=======
    sessionStorage.removeItem(`prefill_enquiry_${classId}`);
>>>>>>> develop
    if (classType !== "") {
      sessionStorage.setItem(`admission_class_type_${classId}`, classType);
    } else {
      sessionStorage.removeItem(`admission_class_type_${classId}`);
    }
    navigate(`/class/${classId}/instructions`, {
      state: {
        academicYr: selectedClass.academic_yr ?? selectedClass.academicYear,
        classType,
        existingForms,
      },
    });
  };

<<<<<<< HEAD
=======
  const handleApplyFromEnquiry = (enquiry) => {
    const classId = enquiry.class_id ?? enquiry.classId;
    if (!classId) {
      toast.error("Class information is missing for this enquiry.");
      return;
    }
    const matchedClass = findClassById(classId);
    const enquiryType = getSelectedShift(enquiry);
    const existingForms = buildCompactForms(forms);
    clearFormId(classId);
    clearApplicationData(classId);
    if (enquiryType !== "") {
      sessionStorage.setItem(`admission_class_type_${classId}`, enquiryType);
    } else {
      sessionStorage.removeItem(`admission_class_type_${classId}`);
    }
    try {
      sessionStorage.setItem(
        `prefill_enquiry_${classId}`,
        JSON.stringify({
          ...enquiry,
          class_id: classId,
          type: enquiryType,
        }),
      );
    } catch {
      // Ignore storage errors
    }
    navigate(`/class/${classId}/application/student`, {
      state: {
        academicYr:
          enquiry.academic_yr ??
          enquiry.academic_year ??
          matchedClass?.academic_yr ??
          matchedClass?.academicYear,
        classId,
        classType: enquiryType,
        enquiryType,
        existingForms,
        enquiry: {
          ...enquiry,
          class_id: classId,
          type: enquiryType,
        },
        fromEnquiry: true,
      },
    });
  };

>>>>>>> develop
  const handleLogout = () => {
    clearSession();
    navigate("/login");
  };

  const handleEditForm = (form) => {
    saveFormId(form.class_id, form.form_id);
    navigate(getResumePath(form.class_id));
  };

  const handlePayForm = (form) => {
    if (!isApplicationComplete(form.class_id, form.form_id)) {
      toast.error(PAYMENT_INCOMPLETE_MESSAGE, { id: "payment-incomplete" });
      return;
    }
    saveFormId(form.class_id, form.form_id);
    navigate(`/class/${form.class_id}/application/payment`);
  };

  const handleDownloadForm = async (form) => {
    try {
      const blob = await downloadOnlineFormPdf(form.form_id, narId);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${form.form_id}.pdf`;
      link.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not download the form."));
    }
  };

<<<<<<< HEAD
  const findClassById = (classId) => {
    if (classId === undefined || classId === null || classId === "")
      return undefined;
    const sameId = (c) => String(c.id ?? c.class_id) === String(classId);
    return (
      classes.find(sameId) ??
      userClasses.find(sameId) ??
      enquiryClasses.find(sameId)
    );
  };

=======
>>>>>>> develop
  const getClassLabel = (classId, form) => {
    const match = findClassById(classId);
    const rawType = form?.type ?? form?.shift ?? "";
    const hasExplicitType = String(rawType ?? "").trim() !== "";
    const formattedSuffix = formatShiftSuffix(rawType);
    if (match) {
      const baseLabel = formatClassLabel({
        ...match,
        ...(hasExplicitType ? { type: rawType, shift: rawType } : {}),
      });
      if (hasExplicitType) {
        const cleanBase = stripTrailingShift(baseLabel);
        return formattedSuffix
          ? `${cleanBase} (${formattedSuffix})`
          : cleanBase;
      }
      return baseLabel;
    }
    const fallbackName = form?.class_name ?? form?.class ?? classId;
    if (hasExplicitType && formattedSuffix) {
      return `${stripTrailingShift(fallbackName)} (${formattedSuffix})`;
    }
    return fallbackName;
  };

  const getEnquiryClassLabel = (enquiry) => {
    const match = findClassById(enquiry.class_id);
<<<<<<< HEAD
    if (match) return formatClassLabel(match);
    return enquiry.class_name ?? enquiry.class ?? "—";
=======
    const rawLabel = match
      ? formatClassLabel(match)
      : (enquiry.class_name ?? enquiry.class ?? "—");
    return stripTrailingShift(rawLabel) || "—";
>>>>>>> develop
  };

  const getEnquiryAcademicYear = (enquiry) => {
    const direct = enquiry.academic_yr ?? enquiry.academic_year;
    if (direct) return direct;
    const match = findClassById(enquiry.class_id);
    return match?.academic_yr ?? match?.academic_year ?? "—";
  };

  const getEnquiryClassWithYear = (enquiry) => {
    const label = getEnquiryClassLabel(enquiry);
    const year = getEnquiryAcademicYear(enquiry);
    return year && year !== "—" ? `${label} (${year})` : label;
  };

  const getEnquiryDate = (enquiry) =>
    formatDMY(
      enquiry.enquiry_date ?? enquiry.created_at ?? enquiry.date ?? "",
    ) || "—";

<<<<<<< HEAD
  // const getFullName = (form) => {
  //   return [form.first_name, form.mid_name, form.last_name]
  //     .filter(Boolean)
  //     .join(" ");
  // };
  const toTitleCase = (value) =>
    String(value ?? "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());

=======
>>>>>>> develop
  const getFullName = (form) => {
    const combined = [form.first_name, form.mid_name, form.last_name]
      .filter(Boolean)
      .join(" ");
    return toTitleCase(combined || form.student_name || "");
  };

<<<<<<< HEAD
  const getEnquiryStudentName = (enquiry) => {
    return (
      [enquiry.first_name, enquiry.middle_name, enquiry.last_name]
        .filter(Boolean)
        .join(" ") ||
      enquiry.student_name ||
      "—"
    );
  };
=======
  const getEnquiryStudentName = (enquiry) =>
    [enquiry.first_name, enquiry.middle_name, enquiry.last_name]
      .filter(Boolean)
      .join(" ") ||
    enquiry.student_name ||
    "—";
>>>>>>> develop

  const getAppInfo = (form) =>
    applications.find((a) => String(a.form_id) === String(form.form_id));

  const getPaymentStatus = (form) =>
    getAppInfo(form)?.payment_status ??
    form.payment_status ??
    form.paymentStatus ??
    null;

  const isPaid = (form) => {
    const info = getAppInfo(form);
    const db = (info?.payment_db_status ?? "").toString().trim().toLowerCase();
    const status = (getPaymentStatus(form) ?? "")
      .toString()
      .trim()
      .toLowerCase();
    return db === "s" || status === "success";
  };

  const getPaymentLabel = (form) => getPaymentStatus(form) ?? "—";

  const getInterviewDate = (form) => {
    const rawDate =
      getAppInfo(form)?.interview_date ?? form.interview_date ?? null;
    if (!rawDate) return "No interview scheduled.";
    return formatDMY(rawDate) || rawDate;
  };

  const getInterviewTime = (form) => {
    const info = getAppInfo(form);
    const from = (info?.interview_time_from ?? form.interview_time_from ?? "")
      .toString()
      .trim();
    const to = (info?.interview_time_to ?? form.interview_time_to ?? "")
      .toString()
      .trim();
<<<<<<< HEAD

=======
>>>>>>> develop
    if (from && to) return `${from} - ${to}`;
    return from || to || "—";
  };

  return (
    <div className="min-h-screen bg-page">
      <header className="bg-navy sticky top-0 z-40">
<<<<<<< HEAD
        <div className="max-w-5xl mx-auto px-4 py-1.5 flex flex-col sm:flex-row items-center justify-between gap-1">
=======
        <div className="max-w-5xl lg:max-w-7xl mx-auto px-4 py-1.5 flex flex-col sm:flex-row items-center justify-between gap-1">
>>>>>>> develop
          <SchoolIdentity
            containerClassName="flex items-center gap-3"
            imageClassName="w-9 h-9 bg-white rounded-full object-contain p-0.5 flex-shrink-0"
            nameClassName="text-center sm:text-left text-sm sm:text-base font-bold text-white"
            subtitleClassName="text-[10px] text-blue-200"
          />
          <div className="text-center sm:text-right">
            <p className="text-xs sm:text-sm text-white">
              Welcome, {fullName || "Applicant"}
            </p>
            <button
              onClick={handleLogout}
              className="mt-1 text-xs bg-teal-500 text-white font-medium px-3 py-1.5 rounded hover:bg-teal-600"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

<<<<<<< HEAD
      <main className="max-w-5xl mx-auto px-4 py-10">
=======
      <main className="max-w-5xl lg:max-w-7xl mx-auto px-4 py-10">
>>>>>>> develop
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div
            className="bg-gradient-to-br from-navy to-navy-light rounded-xl shadow-xl p-6 text-white relative z-30 border-t-4 border-brass transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1] hover:shadow-2xl hover:shadow-navy/50 hover:ring-2 hover:ring-brass"
            ref={dropdownRef}
          >
            <h2 className="text-lg font-semibold mb-4 text-center tracking-tight">
              Apply For New Admission
            </h2>
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              disabled={loadingUserClasses}
              aria-expanded={dropdownOpen}
              className={`w-full flex items-center justify-between rounded-lg px-3 py-2 bg-white text-navy text-sm font-medium transition-all duration-200 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brass disabled:opacity-60 ${
                dropdownOpen ? "ring-2 ring-brass" : ""
              }`}
            >
              {loadingUserClasses ? "Loading classes..." : "SELECT CLASS"}
              <span
<<<<<<< HEAD
                className={`text-brass transition-transform duration-300 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
=======
                className={`text-brass transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`}
>>>>>>> develop
              >
                ▾
              </span>
            </button>
            <div
              className={`absolute left-6 right-6 mt-2 bg-white rounded-lg shadow-2xl ring-1 ring-black/5 overflow-hidden z-50 text-slate-800 origin-top transition-all duration-200 ease-out motion-reduce:transition-none ${
                dropdownOpen
                  ? "opacity-100 translate-y-0 scale-100 visible"
                  : "opacity-0 -translate-y-2 scale-95 invisible pointer-events-none"
              }`}
            >
              {userClasses.length === 0 ? (
                <p className="px-4 py-3 text-sm text-slate-500">
                  No classes available.
                </p>
              ) : (
                userClasses.map((c, i) => (
                  <div
                    key={`${c.id ?? c.class_id}-${getSelectedShift(c)}`}
                    className={`transition-all duration-300 ease-out motion-reduce:transition-none ${
                      dropdownOpen
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 -translate-x-2"
                    }`}
                    style={{
                      transitionDelay: dropdownOpen
                        ? `${80 + i * 45}ms`
                        : "0ms",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleClassSelect(c)}
                      className="group relative w-full text-left px-4 py-3 text-sm font-medium border-b border-slate-100 transition-all duration-200 hover:bg-slate-50 hover:pl-6 hover:text-navy"
                    >
                      <span className="absolute left-0 top-0 h-full w-1 bg-brass scale-y-0 group-hover:scale-y-100 transition-transform duration-200" />
                      {formatClassLabel(c)}
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-xl p-6 text-center border-t-4 border-brass transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1] hover:shadow-2xl hover:shadow-navy/30 hover:ring-2 hover:ring-brass">
            <h2 className="text-lg font-semibold text-navy mb-3">Forms</h2>
            <div className="flex items-center justify-center gap-6">
              <div>
                <p className="text-3xl font-bold text-brass">
                  {loadingSummary ? "—" : summary.totalFormsRegistered}
                </p>
                <p className="text-xs text-slate-500 mt-1">Admission Forms</p>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div>
                <p className="text-3xl font-bold text-brass">
                  {loadingEnquiries ? "—" : enquiries.length}
                </p>
                <p className="text-xs text-slate-500 mt-1">Enquiries</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-xl p-6 text-center flex flex-col items-center justify-center border-t-4 border-brass transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1] hover:shadow-2xl hover:shadow-navy/30 hover:ring-2 hover:ring-brass">
            <h2 className="text-lg font-semibold text-navy mb-3">
              For Admission Request
            </h2>
            <button
              type="button"
              onClick={() => setShowEnquiry(true)}
              className="bg-navy text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[#1E3A5F]"
            >
              💬 Admission Enquiry
            </button>
          </div>
        </div>

        <div className="flex gap-2 mt-8">
          <button
            type="button"
            onClick={() => setActiveTab("applications")}
            className={`px-5 py-2 text-sm font-semibold rounded-t-lg border-t-4 transition-all duration-200 ${
              activeTab === "applications"
                ? "bg-white text-navy shadow border-brass"
                : "bg-slate-100 text-slate-500 border-transparent hover:bg-white/70 hover:text-navy"
            }`}
          >
            Admission Applications
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("enquiries")}
            className={`px-5 py-2 text-sm font-semibold rounded-t-lg border-t-4 transition-all duration-200 ${
              activeTab === "enquiries"
                ? "bg-white text-navy shadow border-brass"
                : "bg-slate-100 text-slate-500 border-transparent hover:bg-white/70 hover:text-navy"
            }`}
          >
            Enquiries
          </button>
        </div>

        {activeTab === "applications" && (
          <div
<<<<<<< HEAD
            className="bg-white rounded-xl shadow-md overflow-auto table-scroll tab-panel"
            style={{ maxHeight: "max(16rem, calc(100dvh - 24rem))" }}
          >
            <table className="w-full text-sm text-left">
              <thead className="bg-navy text-white sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3 font-semibold">Form No</th>
                  <th className="px-4 py-3 font-semibold">Full Name</th>
                  <th className="px-4 py-3 font-semibold">Class</th>
                  <th className="px-4 py-3 font-semibold">
                    Application Status
                  </th>
                  <th className="px-4 py-3 font-semibold">Interview Date</th>
                  <th className="px-4 py-3 font-semibold">Interview Time</th>
                  <th className="px-4 py-3 font-semibold">Payment Status</th>
                  <th className="px-4 py-3 font-semibold">Payment</th>
                  <th className="px-4 py-3 font-semibold">Action</th>
=======
            className="bg-white rounded-xl shadow-md overflow-x-auto overflow-y-auto table-scroll tab-panel"
            style={{ maxHeight: "max(16rem, calc(100dvh - 24rem))" }}
          >
            <table className="w-full text-[13px] lg:text-sm text-left">
              <thead className="bg-navy text-white sticky top-0 z-10">
                <tr>
                  <th className="px-3 py-2.5 lg:px-3.5 lg:py-3 font-semibold whitespace-nowrap">
                    Form No
                  </th>
                  <th className="px-3 py-2.5 lg:px-3.5 lg:py-3 font-semibold whitespace-nowrap">
                    Full Name
                  </th>
                  <th className="px-3 py-2.5 lg:px-3.5 lg:py-3 font-semibold whitespace-nowrap">
                    Class
                  </th>
                  <th className="px-3 py-2.5 lg:px-3.5 lg:py-3 font-semibold">
                    Application Status
                  </th>
                  <th className="px-3 py-2.5 lg:px-3.5 lg:py-3 font-semibold whitespace-nowrap">
                    Interview Date
                  </th>
                  <th className="px-3 py-2.5 lg:px-3.5 lg:py-3 font-semibold whitespace-nowrap">
                    Interview Time
                  </th>
                  <th className="px-3 py-2.5 lg:px-3.5 lg:py-3 font-semibold">
                    Payment Status
                  </th>
                  <th className="px-3 py-2.5 lg:px-3.5 lg:py-3 font-semibold whitespace-nowrap">
                    Payment
                  </th>
                  <th className="px-3 py-2.5 lg:px-3.5 lg:py-3 font-semibold whitespace-nowrap">
                    Action
                  </th>
>>>>>>> develop
                </tr>
              </thead>
              <tbody>
                {loadingForms ? (
                  <tr>
                    <td
                      colSpan={9}
                      className="px-4 py-6 text-center text-slate-500"
                    >
                      Loading applications...
                    </td>
                  </tr>
                ) : forms.length === 0 ? (
                  <tr>
                    <td
                      colSpan={9}
                      className="px-4 py-6 text-center text-slate-500"
                    >
                      No admission forms have been submitted yet.
                    </td>
                  </tr>
                ) : (
                  forms.map((form, i) => (
                    <tr
                      key={form.form_id}
                      className="border-t border-slate-100 row-in hover:bg-slate-50 transition-colors"
<<<<<<< HEAD
                      style={{
                        animationDelay: `${Math.min(i, 8) * 40}ms`,
                      }}
                    >
                      <td className="px-4 py-3 text-nowrap">{form.form_id}</td>
                      <td className="px-4 py-3 text-nowrap">
                        {getFullName(form)}
                      </td>
                      <td className="px-4 py-3">
                        {getClassLabel(form.class_id, form)}
                      </td>
                      <td className="px-4 py-3">
                        {form.admission_form_status}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {getInterviewDate(form)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {getInterviewTime(form)}
                      </td>
                      <td className="px-4 py-3">{getPaymentLabel(form)}</td>
                      <td className="px-4 py-3">
=======
                      style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
                    >
                      <td className="px-3 py-2.5 lg:px-3.5 lg:py-3 whitespace-nowrap">
                        {form.form_id}
                      </td>
                      <td className="px-3 py-2.5 lg:px-3.5 lg:py-3 whitespace-nowrap">
                        {getFullName(form)}
                      </td>
                      <td className="px-3 py-2.5 lg:px-3.5 lg:py-3 whitespace-nowrap">
                        {getClassLabel(form.class_id, form)}
                      </td>
                      <td className="px-3 py-2.5 lg:px-3.5 lg:py-3 whitespace-nowrap">
                        {form.admission_form_status}
                      </td>
                      <td className="px-3 py-2.5 lg:px-3.5 lg:py-3 whitespace-nowrap">
                        {getInterviewDate(form)}
                      </td>
                      <td className="px-3 py-2.5 lg:px-3.5 lg:py-3 whitespace-nowrap">
                        {getInterviewTime(form)}
                      </td>
                      <td className="px-3 py-2.5 lg:px-3.5 lg:py-3 whitespace-nowrap">
                        {getPaymentLabel(form)}
                      </td>
                      <td className="px-3 py-2.5 lg:px-3.5 lg:py-3 whitespace-nowrap">
>>>>>>> develop
                        {isPaid(form) ? (
                          <span
                            className="inline-flex items-center text-green-600"
                            title="Payment completed"
                            aria-label="Payment completed"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              className="w-5 h-5"
                            >
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.7-9.3a1 1 0 00-1.4-1.4L9 10.6 7.7 9.3a1 1 0 00-1.4 1.4l2 2a1 1 0 001.4 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </span>
                        ) : (
                          (() => {
                            const ready = isApplicationComplete(
                              form.class_id,
                              form.form_id,
                            );
                            return (
                              <button
                                onClick={() => handlePayForm(form)}
                                aria-disabled={!ready}
                                className={
                                  ready
                                    ? "text-teal-600 hover:text-teal-800"
                                    : "text-slate-400 opacity-50 cursor-not-allowed"
                                }
                                title={
                                  ready ? "Payment" : PAYMENT_INCOMPLETE_MESSAGE
                                }
                              >
                                💳
                              </button>
                            );
                          })()
                        )}
                      </td>
<<<<<<< HEAD
                      <td className="px-4 py-3">
=======
                      <td className="px-3 py-2.5 lg:px-3.5 lg:py-3 whitespace-nowrap">
>>>>>>> develop
                        {isPaid(form) ? (
                          <button
                            onClick={() => handleDownloadForm(form)}
                            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 text-slate-600 hover:bg-teal-50 hover:text-teal-700 transition-colors"
                            title="Download"
                            aria-label="Download form"
                          >
                            <FontAwesomeIcon icon={faDownload} />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleEditForm(form)}
                            className="text-blue-600 hover:text-blue-800"
                            title="Edit"
                          >
                            ✏️
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "enquiries" && (
          <div
<<<<<<< HEAD
            className="bg-white rounded-xl shadow-md overflow-auto table-scroll tab-panel"
            style={{ maxHeight: "max(16rem, calc(100dvh - 24rem))" }}
          >
            <table className="w-full text-sm text-left">
              <thead className="bg-navy text-white sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3 font-semibold">Enquiry No</th>
                  <th className="px-4 py-3 font-semibold">Student Name</th>
                  <th className="px-4 py-3 font-semibold">Class</th>
                  <th className="px-4 py-3 font-semibold">Enquiry Date</th>
                  <th className="px-4 py-3 font-semibold">Enquiry Status</th>
                  <th className="px-4 py-3 font-semibold">Action</th>
=======
            className="bg-white rounded-xl shadow-md overflow-x-auto overflow-y-auto table-scroll tab-panel"
            style={{ maxHeight: "max(16rem, calc(100dvh - 24rem))" }}
          >
            <table className="w-full text-[13px] lg:text-sm text-left">
              <thead className="bg-navy text-white sticky top-0 z-10">
                <tr>
                  <th className="px-3 py-2.5 lg:px-3.5 lg:py-3 font-semibold whitespace-nowrap">
                    Enquiry No
                  </th>
                  <th className="px-3 py-2.5 lg:px-3.5 lg:py-3 font-semibold whitespace-nowrap">
                    Student Name
                  </th>
                  <th className="px-3 py-2.5 lg:px-3.5 lg:py-3 font-semibold whitespace-nowrap">
                    Class
                  </th>
                  <th className="px-3 py-2.5 lg:px-3.5 lg:py-3 font-semibold whitespace-nowrap">
                    Enquiry Date
                  </th>
                  <th className="px-3 py-2.5 lg:px-3.5 lg:py-3 font-semibold whitespace-nowrap">
                    Enquiry Status
                  </th>
                  <th className="px-3 py-2.5 lg:px-3.5 lg:py-3 font-semibold whitespace-nowrap">
                    Action
                  </th>
                  <th className="px-3 py-2.5 lg:px-3.5 lg:py-3 font-semibold whitespace-nowrap">
                    Admission Form
                  </th>
>>>>>>> develop
                </tr>
              </thead>
              <tbody>
                {loadingEnquiries ? (
                  <tr>
                    <td
<<<<<<< HEAD
                      colSpan={6}
=======
                      colSpan={7}
>>>>>>> develop
                      className="px-4 py-6 text-center text-slate-500"
                    >
                      Loading enquiries...
                    </td>
                  </tr>
                ) : enquiries.length === 0 ? (
                  <tr>
                    <td
<<<<<<< HEAD
                      colSpan={6}
=======
                      colSpan={7}
>>>>>>> develop
                      className="px-4 py-6 text-center text-slate-500"
                    >
                      No enquiries have been submitted yet.
                    </td>
                  </tr>
                ) : (
                  enquiries.map((enquiry, i) => (
                    <tr
                      key={enquiry.enquiry_id ?? enquiry.id}
                      className="border-t border-slate-100 row-in hover:bg-slate-50 transition-colors"
<<<<<<< HEAD
                      style={{
                        animationDelay: `${Math.min(i, 8) * 40}ms`,
                      }}
                    >
                      <td className="px-4 py-3 text-nowrap">
=======
                      style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
                    >
                      <td className="px-3 py-2.5 lg:px-3.5 lg:py-3 whitespace-nowrap">
>>>>>>> develop
                        {enquiry.enquiry_number ??
                          enquiry.enquiry_id ??
                          enquiry.id}
                      </td>
<<<<<<< HEAD
                      <td className="px-4 py-3">
                        {getEnquiryStudentName(enquiry)}
                      </td>
                      <td className="px-4 py-3">
                        {getEnquiryClassWithYear(enquiry)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {getEnquiryDate(enquiry)}
                      </td>
                      <td className="px-4 py-3">
                        {enquiry.status ?? enquiry.enquiry_status ?? "—"}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => setViewEnquiry(enquiry)}
                          className="text-blue-700 font-medium hover:underline"
=======
                      <td className="px-3 py-2.5 lg:px-3.5 lg:py-3 whitespace-nowrap">
                        {getEnquiryStudentName(enquiry)}
                      </td>
                      <td className="px-3 py-2.5 lg:px-3.5 lg:py-3 whitespace-nowrap">
                        {getEnquiryClassWithYear(enquiry)}
                      </td>
                      <td className="px-3 py-2.5 lg:px-3.5 lg:py-3 whitespace-nowrap">
                        {getEnquiryDate(enquiry)}
                      </td>
                      <td className="px-3 py-2.5 lg:px-3.5 lg:py-3 whitespace-nowrap">
                        {enquiry.status ?? enquiry.enquiry_status ?? "—"}
                      </td>
                      <td className="px-3 py-2.5 lg:px-3.5 lg:py-3 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setViewEnquiry(enquiry)}
                          className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors"
>>>>>>> develop
                        >
                          View
                        </button>
                      </td>
<<<<<<< HEAD
=======
                      <td className="px-3 py-2.5 lg:px-3.5 lg:py-3 whitespace-nowrap">
                        {isEnquiryApproved(enquiry) ? (
                          <button
                            type="button"
                            onClick={() => handleApplyFromEnquiry(enquiry)}
                            className="inline-flex items-center gap-1.5 bg-gradient-to-r from-teal-600 to-emerald-600 text-white text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-sm hover:from-teal-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-teal-500/40 transition-all"
                          >
                            <FontAwesomeIcon
                              icon={faFilePen}
                              className="w-3.5 h-3.5"
                            />
                            Fill Form
                          </button>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
>>>>>>> develop
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {viewEnquiry && (
        <EnquiryDetailsModal
          enquiry={viewEnquiry}
          classLabel={getEnquiryClassLabel(viewEnquiry)}
          academicYear={getEnquiryAcademicYear(viewEnquiry)}
          onClose={() => setViewEnquiry(null)}
        />
      )}

      {showEnquiry && (
        <EnquiryModal
          onClose={() => setShowEnquiry(false)}
          onSubmitted={() => loadEnquiries(true)}
        />
      )}
    </div>
  );
}

export default Dashboard;
