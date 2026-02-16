import React, { useState } from "react";
import Home from "./Home";
import Signup from "./signup";
import Login from "./login";
import Student from "./student";
import Warden from "./warden";
import Visitor from "./visitor";
import Records from "./records";
import Festivals from "./festivals";
import MedicalFacilities from "./medicalfacilities";
import "./styles/navbar.css";


function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <div className="navbar">
         <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("student")}>Student</button>
        <button onClick={() => setPage("warden")}>Warden</button>
        <button onClick={() => setPage("visitor")}>Visitor</button>
        <button onClick={() => setPage("records")}>Records</button>
        <button onClick={() => setPage("festivals")}>Festivals</button>
        <button onClick={() => setPage("medical")}>Medical</button>
        <button onClick={() => setPage("signup")}>Signup</button>
        <button onClick={() => setPage("login")}>Login</button>
       

      </div>
    {page === "home" && <Home />}
      {page === "home" && <h2 style={{ textAlign: "center" }}>Welcome to iHostel 👋</h2>}
      {page === "signup" && <Signup />}
      {page === "login" && <Login />}
      {page === "student" && <Student />}
      {page === "warden" && <Warden />}
      {page === "visitor" && <Visitor />}
      {page === "records" && <Records />}
      {page === "festivals" && <Festivals/>}
      {page === "medical" && <MedicalFacilities />}

    </>
  );
}

export default App;
