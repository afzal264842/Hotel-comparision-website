import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PriceTrends from "./pages/PriceTrends";
import AI from "./pages/AI";
import Alerts from "./pages/Alerts";
import Reviews from "./pages/Reviews";
import Funzone from "./pages/Funzone";
import Logout from "./pages/Logout";
import ChatbotComponent from "./components/ChatbotComponent";
import AuthModal from "./components/middleware/AuthModal";
import AdminPanel from "./pages/AdminPanel";
import BookingPage from "./pages/BookingPage";

function App() {
  const [showAuth, setShowAuth] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      setShowAuth(true); // Show the login modal if no token is found in localStorage
    } else {
      setIsLoggedIn(true); // Set the user as logged in if the token is found
    }
  }, []);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true); // Set logged-in state
    setShowAuth(false); // Close modal after login
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("email");
    setIsLoggedIn(false); // Update login state after logout
  };

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <Navbar isLoggedIn={isLoggedIn} handleLogout={handleLogout} setShowAuth={setShowAuth} />
      <div className="p-4 max-w-6xl mx-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/trends" element={<PriceTrends />} />
          <Route path="/AI" element={<AI />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/funzone" element={<Funzone />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/book/:id" element={<BookingPage />} />
        </Routes>
      </div>
      <ChatbotComponent />
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} onLoginSuccess={handleLoginSuccess} />}
    </div>
  );
}

export default App;





