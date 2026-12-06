import { useState } from "react";
import Navbar from "./components/NavBar/navbar.jsx";
import LoginPage from "./pages/login/Login.jsx";
import SignUpPage from "./pages/sign-up/SignUp.jsx";
import ForgotPasswordPage from "./pages/psswdrecovery/ForgotPassword.jsx";

export default function App() {
  const [currentPage, setCurrentPage] = useState("Login");

  return (
    <>
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {currentPage === "Login" && (
        <LoginPage setCurrentPage={setCurrentPage} />
      )}

      {currentPage === "SignUp" && (
        <SignUpPage setCurrentPage={setCurrentPage} />
      )}
      {currentPage === "ForgotPassword" && (
        <ForgotPasswordPage setCurrentPage={setCurrentPage} />
      )}
    </>
  );
}
