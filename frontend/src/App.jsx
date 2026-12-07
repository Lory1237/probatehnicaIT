import { useState } from "react";
import Navbar from "./components/NavBar/navbar.jsx";
import HomePage from "./pages/home/Home.jsx";
import LoginPage from "./pages/login/Login.jsx";
import SignUpPage from "./pages/sign-up/SignUp.jsx";
import ForgotPasswordPage from "./pages/psswdrecovery/ForgotPassword.jsx";
import ProfilePage from "./pages/profile/Profile.jsx";

export default function App() {
  const [currentPage, setCurrentPage] = useState("Home");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const handleLoginSuccess = (userData) => {
    setCurrentUser(userData ?? null);
    setIsLoggedIn(true);
    setCurrentPage("Home");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsLoggedIn(false);
    setCurrentPage("Home");
  };

  return (
    <>
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
      />

      {currentPage === "Home" && (
        <HomePage setCurrentPage={setCurrentPage} isLoggedIn={isLoggedIn} />
      )}

      {currentPage === "Login" && (
        <LoginPage
          setCurrentPage={setCurrentPage}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {currentPage === "SignUp" && (
        <SignUpPage setCurrentPage={setCurrentPage} />
      )}

      {currentPage === "ForgotPassword" && (
        <ForgotPasswordPage setCurrentPage={setCurrentPage} />
      )}

      {currentPage === "Profile" && (
        <ProfilePage
          setCurrentPage={setCurrentPage}
          currentUser={currentUser}
          setCurrentUser={setCurrentUser}
          onLogout={handleLogout}
        />
      )}
    </>
  );
}
