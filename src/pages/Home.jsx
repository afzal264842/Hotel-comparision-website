import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

// Import all images
const images = [
  require("../components/images/img1.jpg"),
  require("../components/images/img2.jpg"),
  require("../components/images/img3.jpg"),
  require("../components/images/img4.jpg"),
  require("../components/images/img5.jpg"),
  require("../components/images/img6.jpg"),
  require("../components/images/img7.jpg"),
  require("../components/images/img8.jpg"),
  require("../components/images/img9.jpg"),
  require("../components/images/img10.jpg"),
];

// Import banner
const bannerImage = require("../components/images/banner.avif");

const Home = () => {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [pendingSearch, setPendingSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/hotels")
      .then((res) => res.json())
      .then((data) => {
        setHotels(data);
        setFilteredHotels(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching hotels:", err);
        setLoading(false);
      });
  }, []);

  const handleSearchClick = () => {
    const term = pendingSearch.toLowerCase();
    setSearchTerm(term);
    const filtered = hotels.filter((hotel) =>
      hotel.hotel_name.toLowerCase().includes(term)
    );
    setFilteredHotels(filtered);
    setVisibleCount(10);
  };

  const loadMoreHotels = () => {
    setVisibleCount((prev) => prev + 8);
  };

  const getRandomImage = () => {
    return images[Math.floor(Math.random() * images.length)];
  };

  return (
    <div className="home-container">
      {/* 🔷 Banner */}
      <div
        className="banner-section"
        style={{ backgroundImage: `url(${bannerImage})` }}
      >
        <h2 className="home-title">Hotel Price Visualizer & Comparison Hub</h2>
        <p className="home-subtitle">
          We do the math, so you don’t have to — because vacations shouldn’t involve calculators!
        </p>
        <div className="search-bar-container">
          <input
            type="text"
            placeholder="Search hotels by name..."
            value={pendingSearch}
            onChange={(e) => setPendingSearch(e.target.value)}
            className="search-bar"
          />
          <button className="search-button" onClick={handleSearchClick}>
            🔍
          </button>
        </div>
      </div>

      {/* 🔷 Hotel Grid */}
      {loading ? (
        <p className="loading">Loading hotels...</p>
      ) : filteredHotels && filteredHotels.length > 0 ? (
        <div>
          <div className="hotel-grid">
            {filteredHotels.slice(0, visibleCount).map((hotel, index) => (
              <div key={index} className="hotel-card">
                <img
                  src={getRandomImage()}
                  alt={hotel.hotel_name}
                  className="hotel-image"
                />
                <h3>
                  <a
                    href={hotel.booking_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hotel-link"
                  >
                    {hotel.hotel_name}
                  </a>
                </h3>
                <p><strong>Price:</strong> ₹{hotel.price}</p>
                <p><strong>Rating:</strong> {hotel.rating}</p>

                <Link to={`/book/${hotel.id}`}>
                  <button className="book-now-button">Book Now</button>
                </Link>
              </div>
            ))}
          </div>

          {visibleCount < filteredHotels.length && (
            <button className="load-more-button" onClick={loadMoreHotels}>
              Load More
            </button>
          )}
        </div>
      ) : (
        <p className="loading">No hotels found.</p>
      )}
    </div>
  );
};

export default Home;
