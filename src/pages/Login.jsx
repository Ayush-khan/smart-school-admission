import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import SchoolIdentity from "../components/SchoolIdentity";
import {
  checkExistingUser,
  createRegistration,
  resendOtp,
  sendOtp,
} from "../services/authService";
import { getErrorMessage } from "../services/apiHelpers";
import {
  saveSessionInfo,
  startResendCooldown,
  getResendRemaining,
} from "../utils/session";
import loginVideo from "../assets/Login_video_Students.mp4";
import loginImgForSacs from "../assets/Admission_Login_Page_img.jpeg";
import { getSchoolCode } from "../utils/schoolCode"; // path apne project ke hisaab se adjust karo

// Does POST /api/admission/registration send the first OTP by itself?
//   true  -> the backend sends it, the frontend only starts the countdown.
//   false -> the frontend calls send-otp after registration, then starts the countdown.
// Set to false because new users were not receiving an OTP. If the backend registration API
// ALSO sends an OTP, the user gets two SMS - then ask the backend developer and set this back to true.
const REGISTRATION_SENDS_OTP = false;

// Backend says "Invalid or missing school code" when the link has no school code.
// Parents cannot fix that, so we show our own message at the top of the form instead.
// To change the wording or the matching rule, edit only these two lines.
const SCHOOL_CODE_ERROR_MESSAGE =
  "Invalid link. Please open the admission page from your school’s website.";
const isSchoolCodeError = (msg) => /school code/i.test(String(msg || ""));

function Login() {
  const [mode, setMode] = useState("mobile"); // 'mobile' or 'email'
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [contactError, setContactError] = useState("");
  const [fullNameError, setFullNameError] = useState("");
  const [formError, setFormError] = useState(""); // form-level error shown at the top of the form
  const [loading, setLoading] = useState(false);
  const [nameLocked, setNameLocked] = useState(false);
  const [existingNarId, setExistingNarId] = useState(null);
  const [resendTimer, setResendTimer] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);
  // const navigate = useNavigate();
  const [today, setToday] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const schoolShortName = location.pathname.split("/").filter(Boolean)[0] || "";
  const schoolCode = getSchoolCode(); // "/SACS/login" -> "SACS", "/STCS/login" -> "STCS"
  const isSacs = schoolCode.toUpperCase() === "SACS";
  // const isSacs = schoolShortName.toUpperCase() === "SACS";

  // const pathSegments = location.pathname.split("/").filter(Boolean);

  useEffect(() => {
    setToday(
      new Date().toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    );
  }, []);

  // Resend OTP countdown: re-sync whenever the contact changes
  // (e.g. coming back from the Verify OTP screen), then tick every second.
  useEffect(() => {
    setResendTimer(getResendRemaining(contact));
  }, [contact]);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const id = setTimeout(() => setResendTimer((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [resendTimer]);

  useEffect(() => {
    setImgFailed(false);
  }, [location.pathname]);
  // Clears the auto-filled name when the contact or mode changes
  const resetExistingUser = () => {
    if (nameLocked) setFullName("");
    setNameLocked(false);
    setExistingNarId(null);
  };

  // Check Existing User: runs once the contact looks valid (read-only lookup)
  useEffect(() => {
    const valid =
      mode === "mobile"
        ? /^\d{10}$/.test(contact)
        : /^\S+@\S+\.\S+$/.test(contact);
    if (!valid) return;

    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const res = await checkExistingUser({ mode, contact });
        if (cancelled) return;
        const d = res?.data ?? res;
        const exists = [true, 1, "1", "true"].includes(
          d?.exists ?? res?.exists,
        );
        if (exists && d?.parent_name) {
          setFullName(d.parent_name);
          setFullNameError("");
          setNameLocked(true);
          setExistingNarId(d.nar_id ?? d.narId ?? null);
        }
      } catch (err) {
        console.warn("check-user failed, continuing as new user", err);
      }
    }, 500);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [contact, mode]);

  // School-code problems go to the top of the form; every other API error stays under the contact field.
  const showError = (msg) => {
    if (isSchoolCodeError(msg)) {
      setFormError(SCHOOL_CODE_ERROR_MESSAGE);
    } else {
      setContactError(msg);
    }
  };

  const validate = () => {
    let valid = true;

    if (!contact.trim()) {
      setContactError(
        mode === "mobile" ? "Mobile number is required" : "Email is required",
      );
      valid = false;
    } else if (mode === "mobile" && !/^\d{10}$/.test(contact)) {
      setContactError("Enter a valid 10-digit mobile number");
      valid = false;
    } else if (mode === "email" && !/^\S+@\S+\.\S+$/.test(contact)) {
      setContactError("Enter a valid email address");
      valid = false;
    } else {
      setContactError("");
    }

    if (nameLocked) {
      setFullNameError("");
    } else if (!fullName.trim()) {
      setFullNameError("Full name is required");
      valid = false;
    } else if (fullName.trim().length > 100) {
      setFullNameError("Full name must be under 100 characters");
      valid = false;
    } else if (!/^[A-Za-z\s.'-]+$/.test(fullName.trim())) {
      setFullNameError("Enter a valid name");
      valid = false;
    } else {
      setFullNameError("");
    }

    return valid;
  };

  // Shared lookup step: reuse the existing account, otherwise register.
  // Returns { narId, isNewUser }. narId is null when something failed.
  const lookupNarId = async () => {
    let knownNarId = existingNarId;
    let knownName = fullName;

    // The check-user lookup runs 500 ms after typing. If the user clicked a button
    // faster than that, check once more here so an old user is never treated as new.
    if (!knownNarId) {
      try {
        const res = await checkExistingUser({ mode, contact });
        const d = res?.data ?? res;
        const exists = [true, 1, "1", "true"].includes(
          d?.exists ?? res?.exists,
        );
        const id = d?.nar_id ?? d?.narId ?? null;
        if (exists && id) {
          knownNarId = id;
          if (d?.parent_name) knownName = d.parent_name;
          setFullName(knownName);
          setFullNameError("");
          setNameLocked(true);
          setExistingNarId(id);
        }
      } catch (err) {
        console.warn("check-user failed, continuing as new user", err);
      }
    }

    // Existing user: reuse the account, do not register again
    if (knownNarId) {
      saveSessionInfo({
        narId: knownNarId,
        mode,
        contact,
        fullName: knownName,
      });
      return { narId: knownNarId, isNewUser: false };
    }

    // New user: Start registration
    const result = await createRegistration({ fullName, mode, contact });
    if (result.success === false) {
      showError(result.message || "Registration failed. Please try again.");
      return { narId: null, isNewUser: true };
    }
    const narId =
      result.data?.nar_id ??
      result.data?.narId ??
      result.nar_id ??
      result.narId;
    if (!narId) {
      setContactError(
        "Registration succeeded, but the admission ID was not returned. Please contact the school.",
      );
      return { narId: null, isNewUser: true };
    }
    saveSessionInfo({ narId, mode, contact, fullName });
    return { narId, isNewUser: true };
  };

  // "Use OTP / Password" — for logging in with an OTP the user already has.
  // Does NOT trigger a new OTP send.
  const submitLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    setContactError("");
    setFullNameError("");
    setFormError("");
    try {
      const { narId, isNewUser } = await lookupNarId();
      if (!narId) return;

      // New user: the first OTP is sent now, so show the countdown on the next screen.
      // Existing user: no new OTP is sent, so no countdown.
      if (isNewUser) {
        if (!REGISTRATION_SENDS_OTP) {
          try {
            await sendOtp({ narId, mode, contact });
          } catch (sendErr) {
            showError(
              getErrorMessage(sendErr, "Could not send OTP. Please try again."),
            );
            return;
          }
        }
        startResendCooldown(contact);
      }

      navigate("/verify-otp", {
        state: { contact, mode, narId, newUser: isNewUser },
      });
    } catch (err) {
      showError(getErrorMessage(err, "Registration failed. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  // "Resend OTP" — explicitly requests a brand-new OTP.
  const submitResendOtp = async () => {
    if (resendTimer > 0) return;
    if (!validate()) return;
    setLoading(true);
    setContactError("");
    setFullNameError("");
    setFormError("");
    try {
      const { narId, isNewUser } = await lookupNarId();
      if (!narId) return;
      try {
        await resendOtp({ narId, mode, contact });
      } catch (otpErr) {
        // A brand-new user may have no OTP to "resend" yet, so fall back to a first send.
        if (!isNewUser) {
          showError(
            getErrorMessage(otpErr, "Could not send OTP. Please try again."),
          );
          return;
        }
        try {
          await sendOtp({ narId, mode, contact });
        } catch (sendErr) {
          showError(
            getErrorMessage(sendErr, "Could not send OTP. Please try again."),
          );
          return;
        }
      }
      startResendCooldown(contact);
      setResendTimer(getResendRemaining(contact));
      toast.success(
        mode === "mobile"
          ? "New OTP sent to your mobile number"
          : "New OTP sent to your email",
      );
      navigate("/verify-otp", {
        state: { contact, mode, narId, justResent: true },
      });
    } catch (err) {
      showError(getErrorMessage(err, "Registration failed. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  const handleContinue = (e) => {
    e.preventDefault();
    submitLogin();
  };

  const handleResend = () => {
    submitResendOtp();
  };

  console.log({
    path: location.pathname,
    hasVideo: !!document.querySelector("video"),
    imgs: [...document.querySelectorAll("img")].map((i) => ({
      src: i.src,
      ok: i.complete && i.naturalWidth > 0,
    })),
  });

  return (
    <div className="min-h-screen">
      <header className="bg-navy sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-2 flex items-center justify-between">
          <SchoolIdentity
            containerClassName="flex items-center gap-3"
            imageClassName="w-10 h-10 bg-white rounded-full object-contain p-0.5 flex-shrink-0"
            nameClassName="text-sm sm:text-base font-bold text-white"
            subtitleClassName="text-[10px] text-blue-200"
          />
          <p className="text-xs sm:text-sm text-blue-100 hidden sm:block">
            {today}
          </p>
        </div>
      </header>

      <div
        className="relative flex items-center justify-center px-4 py-8 sm:py-10 overflow-hidden bg-slate-800"
        style={{ minHeight: "calc(100dvh - 52px)" }}
      >
        {/* <video
          src={loginVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        /> */}
        {isSacs && !imgFailed ? (
          <img
            src={loginImgForSacs}
            alt=""
            aria-hidden="true"
            decoding="async"
            fetchPriority="high"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover blur-[2px] scale-105 pointer-events-none"
          />
        ) : (
          <video
            src={loginVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
        )}
        <div className="absolute inset-0 bg-slate-900/10" />

        <div className="relative flex flex-col lg:flex-row gap-5 max-w-3xl w-full">
          {/* Login card */}
<<<<<<< HEAD
          <div className="flex-1 bg-white/20 backdrop-blur-md rounded-2xl shadow-xl p-5 sm:p-6 border border-white/30">
=======
          <div className="flex-1 bg-white/20  rounded-2xl shadow-xl p-5 sm:p-6 border border-white/30">
>>>>>>> develop
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-4">
              Admission Login
            </h1>

            <div className="flex rounded-full bg-white/40 p-1 mb-4">
              <button
                type="button"
                onClick={() => {
                  if (mode !== "mobile") {
                    setContact("");
                    setFullName("");
                  }
                  resetExistingUser();
                  setMode("mobile");
                  setContactError("");
                  setFullNameError("");
                  setFormError("");
                }}
                className={`flex-1 py-2 rounded-full text-sm font-semibold transition ${
                  mode === "mobile"
                    ? "bg-orange-400 text-slate-900 shadow"
                    : "text-slate-700"
                }`}
              >
                Mobile Login
              </button>
              <button
                type="button"
                onClick={() => {
                  if (mode !== "email") {
                    setContact("");
                    setFullName("");
                  }
                  resetExistingUser();
                  setMode("email");
                  setContactError("");
                  setFullNameError("");
                  setFormError("");
                }}
                className={`flex-1 py-2 rounded-full text-sm font-semibold transition ${
                  mode === "email"
                    ? "bg-orange-400 text-slate-900 shadow"
                    : "text-slate-700"
                }`}
              >
                Email Login
              </button>
            </div>

            {formError && (
              <div
                role="alert"
                className="mb-3 rounded-lg bg-red-50/90 border border-red-300 px-3 py-2 text-sm font-medium text-red-700"
              >
                {formError}
              </div>
            )}

            <form onSubmit={handleContinue} className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-white mb-1">
                  {mode === "mobile" ? "Mobile Number" : "Email Address"}
                </label>
                <input
                  type={mode === "mobile" ? "tel" : "email"}
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    resetExistingUser();
                  }}
                  className={`w-full bg-white/70 rounded-lg px-4 py-2.5 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 ${
                    contactError ? "border-2 border-red-500" : "border-none"
                  }`}
                  placeholder={
                    mode === "mobile"
                      ? "10-digit mobile number"
                      : "you@example.com"
                  }
                />
                {contactError && (
                  <p className="text-sm text-red-200 font-medium mt-1">
                    {contactError}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  readOnly={nameLocked}
                  maxLength={100}
                  className={`w-full rounded-lg px-4 py-2.5 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 ${
                    fullNameError ? "border-2 border-red-500" : "border-none"
                  } ${
                    nameLocked
                      ? "bg-white/40 text-slate-700 cursor-not-allowed"
                      : "bg-white/70"
                  }`}
                  placeholder="Enter your full name"
                />
                {nameLocked && (
                  <p className="text-xs text-white/90 mt-1">
                    Account already exists.
                  </p>
                )}
                {fullNameError && (
                  <p className="text-sm text-red-200 font-medium mt-1">
                    {fullNameError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-400 disabled:opacity-60 text-slate-900 font-semibold py-2.5 rounded-full btn-sweep [--sweep-color:#0F172A] [--sweep-text:#fff]"
              >
                {loading ? "Please wait..." : "Use OTP / Password"}
              </button>
            </form>

            <button
              type="button"
              onClick={handleResend}
              disabled={loading || resendTimer > 0}
              className="w-full mt-3 bg-blue-600 disabled:opacity-60 text-white font-semibold py-2.5 rounded-full btn-sweep [--sweep-color:#fff] [--sweep-text:#2563eb]"
            >
              {resendTimer > 0
                ? `Resend OTP in ${resendTimer}s`
                : `Resend OTP to ${mode === "mobile" ? "mobile number" : "your email ID"}`}
            </button>
          </div>

          {/* Instructions card */}
<<<<<<< HEAD
          <div className="lg:w-75 bg-white/85 backdrop-blur-md rounded-2xl shadow-xl p-5 self-start">
=======
          <div className="lg:w-75 bg-white/85  rounded-2xl shadow-xl p-5 self-start">
>>>>>>> develop
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              Instructions
            </h2>
            <ul className="list-disc list-outside pl-5 space-y-3 text-sm text-slate-700">
              <li>
                The OTP you receive during your first login will become your
                password.
              </li>
              <li>Please keep this OTP safe for future use.</li>
              <li>
                Every time you log in, you can use this first OTP as your
                password.
              </li>
              <li>
                If you forget your password, you can click "Resend OTP" to
                receive a new OTP.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
