import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { getSchoolInformation } from "./services/schoolService";
import { getSchoolRecord } from "./components/SchoolIdentity";
import { Toaster } from "react-hot-toast";
import Login from "./pages/Login";
import VerifyOtp from "./pages/VerifyOtp";
import Dashboard from "./pages/Dashboard";
import ClassInstructions from "./pages/ClassInstructions";
import ClassStudentDetails from "./pages/ClassStudentDetails";
import ClassAddressDetails from "./pages/ClassAddressDetails";
import ClassSiblingDetails from "./pages/ClassSiblingDetails";
import ClassDocuments from "./pages/ClassDocuments";
import ClassReview from "./pages/ClassReview";
import ClassDeclaration from "./pages/ClassDeclaration";
import ClassPayment from "./pages/ClassPayment";
import ClassReceipt from "./pages/ClassReceipt";
import ClassStatus from "./pages/ClassStatus";
import ClassConfirmation from "./pages/ClassConfirmation";
import PaymentResult from "./pages/PaymentResult";

function App() {
  useEffect(() => {
    let active = true;
    getSchoolInformation()
      .then((response) => {
        const school = getSchoolRecord(response);
        const name = school?.school_name ?? school?.schoolName ?? school?.name;
        if (active && typeof name === "string" && name.trim()) {
          document.title = `${name.trim()} — Online Admission Portal`;
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);
  return (
    <>
      <Toaster position="top-center" toastOptions={{ duration: 3000 }} />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route
          path="/class/:classId/instructions"
          element={<ClassInstructions />}
        />
        <Route
          path="/class/:classId/application/student"
          element={<ClassStudentDetails />}
        />
        <Route
          path="/class/:classId/application/address"
          element={<ClassAddressDetails />}
        />
        {/* Parent Details is now part of the Sibling Details page; keep old links working. */}
        <Route
          path="/class/:classId/application/parents"
          element={<Navigate to="../siblings" relative="path" replace />}
        />
        <Route
          path="/class/:classId/application/siblings"
          element={<ClassSiblingDetails />}
        />
        <Route
          path="/class/:classId/application/academic"
          element={<Navigate to="../student" relative="path" replace />}
        />
        {/* Additional Info is now part of Student Details; keep old links working. */}
        <Route
          path="/class/:classId/application/additional"
          element={<Navigate to="../student" relative="path" replace />}
        />
        <Route
          path="/class/:classId/application/documents"
          element={<ClassDocuments />}
        />
        <Route
          path="/class/:classId/application/review"
          element={<ClassReview />}
        />
        <Route
          path="/class/:classId/application/declaration"
          element={<ClassDeclaration />}
        />
        <Route
          path="/class/:classId/application/payment"
          element={<ClassPayment />}
        />
        <Route
          path="/class/:classId/application/payment-result"
          element={<PaymentResult />}
        />
        <Route
          path="/class/:classId/application/receipt"
          element={<ClassReceipt />}
        />
        <Route path="/class/:classId/status" element={<ClassStatus />} />
        <Route
          path="/class/:classId/application/confirmation"
          element={<ClassConfirmation />}
        />
      </Routes>
    </>
  );
}

export default App;
