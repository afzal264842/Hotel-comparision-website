const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const app = express();
const PORT = 5000;
const JWT_SECRET = "your_jwt_secret_key";

app.use(cors());
app.use(express.json());

// ✅ DB Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "hotel_data"
});

db.connect(err => {
  if (err) console.error("❌ DB connection failed:", err);
  else console.log("✅ Connected to MySQL");
});

// ✅ Middleware to authenticate and authorize
const authenticateToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Token required" });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Invalid token" });
    req.user = user;
    next();
  });
};

const authorizeAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Admins only" });
  }
  next();
};

// ✅ Register
app.post("/register", async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) return res.status(400).json({ error: "All fields required" });

  try {
    const hash = await bcrypt.hash(password, 10);
    db.query(
      "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)",
      [username, email, hash, "user"],
      err => {
        if (err) return res.status(500).json({ error: "Registration failed" });
        res.status(201).json({ message: "Registered successfully" });
      }
    );
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Login
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, results) => {
    if (err || results.length === 0) return res.status(401).json({ error: "Invalid credentials" });

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: "1h" });
    res.json({ message: "Login successful", token, username: user.username, email: user.email, role: user.role });
  });
});

// ✅ Logout (Stateless)
app.post("/logout", (req, res) => res.json({ message: "Logged out" }));

// ✅ Get all hotels
app.get("/hotels", (req, res) => {
  db.query("SELECT * FROM hotels", (err, results) => {
    if (err) return res.status(500).json({ error: "Failed to fetch hotels" });
    res.json(results);
  });
});

// ✅ Admin: Add Hotel
app.post("/add-hotel", authenticateToken, authorizeAdmin, (req, res) => {
  const {
    hotel_name, city, rating, reviews, star_rating,
    location, price, booking_website, distance
  } = req.body;

  const query = `
    INSERT INTO hotels 
    (hotel_name, city, rating, reviews, star_rating, location, price, booking_website, distance) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  db.query(query, [
    hotel_name, city, rating, reviews, star_rating,
    location, price, booking_website, distance
  ], (err) => {
    if (err) return res.status(500).json({ error: "Failed to add hotel" });
    res.status(201).json({ message: "Hotel added!" });
  });
});

// ✅ Admin: Delete Hotel
app.delete("/delete-hotel/:id", authenticateToken, authorizeAdmin, (req, res) => {
  const id = req.params.id;
  db.query("DELETE FROM hotels WHERE id = ?", [id], err => {
    if (err) return res.status(500).json({ error: "Delete failed" });
    res.json({ message: "Deleted successfully" });
  });
});

// ✅ Route: Price Trends
app.get("/PriceTrends", (req, res) => {
  res.json({
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    data: {
      Mumbai:   [2800, 3000, 3500, 3300, 3600, 4000],
      Delhi:    [2600, 2900, 3200, 3100, 3300, 3700],
      Chennai:  [2400, 2700, 3100, 2900, 3100, 3500],
      Bangalore:[2700, 2800, 2900, 3000, 3100, 3300],
      Goa:      [2900, 3100, 3400, 3500, 3700, 3900]
    },
    avgPriceCities: [
      { city: "Mumbai", avgPrice: 3500 },
      { city: "Delhi", avgPrice: 3200 },
      { city: "Chennai", avgPrice: 2900 },
      { city: "Goa", avgPrice: 3600 },
      { city: "Bangalore", avgPrice: 3050 }
    ],
    ratingDistribution: [
      { range: "5 Stars", count: 10 },
      { range: "4 Stars", count: 14 },
      { range: "3 Stars", count: 5 },
      { range: "Below 3", count: 3 }
    ]
  });
});

// ✅ Reviews
app.get("/reviews", (req, res) => {
  db.query("SELECT * FROM reviews ORDER BY date DESC", (err, results) => {
    if (err) return res.status(500).json({ error: "Failed to fetch reviews" });
    res.json(results);
  });
});

// ✅ Itineraries
app.get("/itineraries", (req, res) => {
  const destination = req.query.destination;
  let query = "SELECT * FROM itineraries";
  if (destination) {
    query += ` WHERE destination LIKE '%${destination}%'`;
  }
  db.query(query, (err, result) => {
    if (err) return res.status(500).json({ error: "Error fetching itineraries" });
    res.json(result);
  });
});

// ✅ Chatbot
app.post("/chatbot", async (req, res) => {
  const input = req.body.message.toLowerCase();

  const reply = await new Promise(resolve => {
    if (input.includes("hello") || input.includes("hi")) {
      resolve("Hi! How can I help with your travel?");
    } else if (input.includes("itinerary")) {
      resolve("Which destination are you interested in?");
    } else if (input.includes("destinations")) {
      db.query("SELECT DISTINCT destination FROM itineraries", (err, result) => {
        if (err) resolve("Unable to fetch destinations.");
        else resolve("We have itineraries for: " + result.map(r => r.destination).join(", "));
      });
    } else {
      resolve("I'm here to help with hotels and itineraries.");
    }
  });

  res.json({ message: reply });
});

app.get("/destinations", (req, res) => {
  db.query("SELECT DISTINCT destination FROM itineraries", (err, result) => {
    if (err) return res.status(500).json({ error: "Failed to fetch destinations" });
    res.json(result.map(row => row.destination));
  });
});


// ✅ Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
