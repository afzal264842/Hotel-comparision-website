import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PriceTrends from "./pages/PriceTrends";
import AISuggestions from "./pages/AI";
import Alerts from "./pages/Alerts";
import Reviews from "./pages/Reviews";
import Funzone from "./pages/Funzone";
import Logout from "./pages/Logout";
import ChatbotComponent from "./components/ChatbotComponent";
import AuthModal from "./components/middleware/AuthModal"; // ✅ import modal
import AdminPanel from "./pages/AdminPanel";
import BookingPage from "./pages/BookingPage";

function App() {
  const [showAuth, setShowAuth] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setShowAuth(true);
    }
  }, []);

  const handleLoginSuccess = () => {
    setShowAuth(false);
    window.location.reload();
  };

  return (
    <Router>
      <div className="bg-gray-50 min-h-screen font-sans">
        <Navbar />
        <div className="p-4 max-w-6xl mx-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/trends" element={<PriceTrends />} />
            <Route path="/ai-suggestions" element={<AISuggestions />} />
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
    </Router>
  );
}

export default App;


