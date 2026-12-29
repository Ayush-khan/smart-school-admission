// School short names typed after the site address,
// e.g. https://admtest.evolvu.in/SACS  ->  opens the SACS school.
// The same code is sent to the backend in the "X-School-Code" header
// (see apiClient.js); the backend maps it to the school's database.
export const SCHOOL_CODES = ["SACS", "STCS", "JPS", "HSCS"];

const APP_ROUTE_SEGMENTS = ["login", "verify-otp", "dashboard", "class"];

// School-code prefixes are accepted dynamically; known codes retain their
// canonical spelling, while new codes are normalized to uppercase.
export const getSchoolCode = () => {
  const first = window.location.pathname.split("/")[1] || "";
  if (!first || APP_ROUTE_SEGMENTS.includes(first.toLowerCase())) return "";
  return (
    SCHOOL_CODES.find((c) => c.toLowerCase() === first.toLowerCase()) ||
    first.toUpperCase()
  );
};

// Path prefix for the router, e.g. '/SACS' or '' (no school code).
export const getSchoolBasePath = () => {
  const code = getSchoolCode();
  return code ? `/${code}` : "";
};
