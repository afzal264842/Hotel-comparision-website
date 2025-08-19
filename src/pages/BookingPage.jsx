import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./BookingPage.css";

const BookingPage = () => {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    room_type: "",
    checkin: "",
    checkout: "",
    rooms: 1,
  });
  const [isConfirmed, setIsConfirmed] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:5000/hotels`)
      .then((res) => res.json())
      .then((data) => {
        const selectedHotel = data.find((h) => h.id.toString() === id);
        setHotel(selectedHotel);
      });
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsConfirmed(true); // hide form, show confirmation
  };

  if (!hotel) return <p>Loading hotel details...</p>;

  return (
    <div className="booking-container">
      <h2>🛎️ Book Your Stay at {hotel.hotel_name}</h2>

      {!isConfirmed ? (
        <form className="booking-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
          />
          <select
            name="room_type"
            value={form.room_type}
            onChange={handleChange}
            required
          >
            <option value="">Select Room Type</option>
            <option value="Standard">Standard</option>
            <option value="Deluxe">Deluxe</option>
            <option value="Suite">Suite</option>
          </select>
          <label>Check-in:</label>
          <input
            type="date"
            name="checkin"
            value={form.checkin}
            onChange={handleChange}
            required
          />
          <label>Check-out:</label>
          <input
            type="date"
            name="checkout"
            value={form.checkout}
            onChange={handleChange}
            required
          />
          <label>Number of Rooms:</label>
          <input
            type="number"
            name="rooms"
            value={form.rooms}
            onChange={handleChange}
            min="1"
            max="10"
            required
          />
          <button type="submit">Confirm Booking</button>
        </form>
      ) : (
        <div className="confirmation-message">
          <h3>✅ Booking Confirmed!</h3>
          <p><strong>Name:</strong> {form.name}</p>
          <p><strong>Email:</strong> {form.email}</p>
          <p><strong>Phone:</strong> {form.phone}</p>
          <p><strong>Room Type:</strong> {form.room_type}</p>
          <p><strong>Check-in:</strong> {form.checkin}</p>
          <p><strong>Check-out:</strong> {form.checkout}</p>
          <p><strong>No. of Rooms:</strong> {form.rooms}</p>
          <p><strong>Hotel:</strong> {hotel.hotel_name} ({hotel.city})</p>
        </div>
      )}

      <div className="booking-note">
        <p>🕒 Check-in Time: <strong>12:00 PM</strong></p>
        <p>🕚 Check-out Time: <strong>11:00 AM</strong></p>
        <p>👨‍👩‍👧‍👦 <strong>Max occupancy per room:</strong> 2 Adults & 1 Child</p>
        <p>💳 <strong>Payment:</strong> Pay at Hotel</p>
      </div>
    </div>
  );
};

export default BookingPage;
