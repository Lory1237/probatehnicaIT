import { useState } from 'react';
import Navbar from './components/NavBar/Navbar.jsx';
import SignUpPage from './pages/sign-up/SignUp.jsx';
// import HomePage from './pages/home/Home';
// import LoginPage from './pages/login/Login';

export default function App() {
  const [currentPage, setCurrentPage] = useState('SignUp');

  return (
    <>
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {currentPage === 'SignUp' && <SignUpPage />}
      {/* {currentPage === 'home' && <HomePage />} */}
      {/* {currentPage === 'login' && <LoginPage />} */}
    </>
  );
}
