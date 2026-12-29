// Local association for forms created from an enquiry. The server must enforce
// uniqueness as well to cover other browsers and devices.
const storageKey = (narId) => `linked_enquiry_applications_${narId}`;

export function getEnquiryApplications(narId) {
  if (!narId) return {};
  try {
    const value = JSON.parse(localStorage.getItem(storageKey(narId)) || "{}");
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

export function saveEnquiryApplication(narId, enquiryId, formId) {
  if (!narId || enquiryId == null || enquiryId === "" || !formId) return;
  try {
    const applications = getEnquiryApplications(narId);
    applications[String(enquiryId)] = String(formId);
    localStorage.setItem(storageKey(narId), JSON.stringify(applications));
  } catch {
    // The application was saved even if browser storage is unavailable.
  }
}
