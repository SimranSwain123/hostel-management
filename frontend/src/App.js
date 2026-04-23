import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import HomePage from "./HomePage";
import Home from "./Home";
import Signup from "./signup";
import Login from "./login";
import Student from "./student";
import Warden from "./warden";
import Visitor from "./visitor";
import Records from "./records";
import Festivals from "./festivals";
import MedicalFacilities from "./medicalfacilities";
import Amenities from "./amenities";
import Admin from "./admin";
import Footer from "./Footer";

// Student pages
import MakePayment from "./pages/MakePayment";
import StudentLog from "./pages/StudentLog";
import UploadApplication from "./pages/UploadApplication";
import UploadDocuments from "./pages/UploadDocuments";
import SecretaryElection from "./pages/SecretaryElection";

// Warden pages
import ManageAttendance from "./pages/ManageAttendance";
import WardenLog from "./pages/WardenLog";
import AmenitiesHandling from "./pages/AmenitiesHandling";
import TenderManagement from "./pages/TenderManagement";
import GrantPermissions from "./pages/GrantPermissions";

// Admin pages
import GlobalNotice from "./pages/GlobalNotice";
import ManageStaff from "./pages/ManageStaff";
import ExportReports from "./pages/ExportReports";
import SecurityLogs from "./pages/SecurityLogs";

// Visitor pages
import VisitorPayment from "./pages/VisitorPayment";
import ClearFormalities from "./pages/ClearFormalities";

// Shared tools
import ImageViewer from "./pages/ImageViewer";

function App() {
  const [page, setPage] = useState("home");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [userName, setUserName] = useState(localStorage.getItem("userName") || "");

  // Keep userName in sync when page changes (e.g. after login)
  useEffect(() => {
    setUserName(localStorage.getItem("userName") || "");
  }, [page]);

  console.log("V2 PREMIUM UI LOADED!");

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {page !== "home" && <Navbar setPage={setPage} setIsSidebarOpen={setIsSidebarOpen} userName={userName} setUserName={setUserName} />}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} setPage={setPage} />

      <main style={{ paddingTop: page !== "home" ? "70px" : "0", flexGrow: 1 }}>
        {page === "home" && <Home setPage={setPage} />}
        {page === "campus" && <HomePage setPage={setPage} />}
        {page === "signin" && <Home setPage={setPage} />}
        {page === "signup" && <Signup setPage={setPage} />}
        {page === "login" && <Login setPage={setPage} setUserName={setUserName} />}
        {page === "student" && <Student setPage={setPage} />}
        {page === "warden" && <Warden setPage={setPage} />}
        {page === "visitor" && <Visitor setPage={setPage} />}
        {page === "others" && <Visitor setPage={setPage} />}
        {page === "records" && <Records />}
        {page === "festivals" && <Festivals setPage={setPage} />}
        {page === "medical" && <MedicalFacilities />}
        {page === "amenities" && <Amenities setPage={setPage} />}
        {page === "admin" && <Admin setPage={setPage} />}

        {/* Student Action Routes */}
        {page === "make-payment" && <MakePayment setPage={setPage} />}
        {page === "student-log" && <StudentLog setPage={setPage} />}
        {page === "upload-app" && <UploadApplication setPage={setPage} />}
        {page === "upload-docs" && <UploadDocuments setPage={setPage} />}
        {page === "secretary-election" && <SecretaryElection setPage={setPage} />}

        {/* Warden Action Routes */}
        {page === "manage-attendance" && <ManageAttendance setPage={setPage} />}
        {page === "warden-log" && <WardenLog setPage={setPage} />}
        {page === "amenities-handling" && <AmenitiesHandling setPage={setPage} />}
        {page === "tender-management" && <TenderManagement setPage={setPage} />}
        {page === "grant-permissions" && <GrantPermissions setPage={setPage} />}

        {/* Admin Action Routes */}
        {page === "global-notice" && <GlobalNotice setPage={setPage} />}
        {page === "manage-staff" && <ManageStaff setPage={setPage} />}
        {page === "export-reports" && <ExportReports setPage={setPage} />}
        {page === "security-logs" && <SecurityLogs setPage={setPage} />}
        
        {/* Visitor Action Routes */}
        {page === "visitor-payment" && <VisitorPayment setPage={setPage} />}
        {page === "clear-formalities" && <ClearFormalities setPage={setPage} />}
        
        {/* Full screen viewer */}
        {page === "image-viewer" && <ImageViewer setPage={setPage} />}
      </main>

      <Footer setPage={setPage} />
    </div>
  );
}

export default App;
