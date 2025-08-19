import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminPanel.css";

const AdminPanel = () => {
  const [hotels, setHotels] = useState([]);
  const [newHotel, setNewHotel] = useState({
    hotel_name: "", city: "", rating: "", reviews: "",
    star_rating: "", location: "", price: "", booking_website: "", distance: ""
  });

  const fetchHotels = async () => {
    try {
      const res = await axios.get("http://localhost:5000/hotels");
      setHotels(res.data);
    } catch (err) {
      console.error("Fetch failed:", err);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const handleChange = (e) => {
    setNewHotel({ ...newHotel, [e.target.name]: e.target.value });
  };

  const handleAddHotel = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:5000/add-hotel", newHotel, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Hotel added!");
      fetchHotels();
    } catch (err) {
      alert("Add failed");
    }
  };

  const handleDeleteHotel = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/delete-hotel/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Deleted!");
      fetchHotels();
    } catch (err) {
      alert("Delete failed");
    }
  };

  const isAdmin = localStorage.getItem("role") === "admin";

  if (!isAdmin) return <h2>🚫 Access denied. Admins only.</h2>;

  return (
    <div className="admin-panel">
      <h2>🛠️ Admin Hotel Panel</h2>
      <div className="form-section">
        <h3>Add Hotel</h3>
        <div className="form-grid">
          {Object.entries(newHotel).map(([key, val]) => (
            <input key={key} type="text" name={key} placeholder={key} value={val} onChange={handleChange} />
          ))}
        </div>
        <button onClick={handleAddHotel}>➕ Add Hotel</button>
      </div>

      <hr />

      <div className="hotel-list">
        <h3>Hotel List</h3>
        {hotels.map(h => (
          <li key={h.id}>
            <strong>{h.hotel_name}</strong> — ₹{h.price}
            <button onClick={() => handleDeleteHotel(h.id)}> 🗑️ Delete</button>
          </li>
        ))}
      </div>
    </div>
  );
};

export default AdminPanel;
