const express = require('express');
const app = express();
const dotenv = require('dotenv');
const cors = require("cors");
const path = require("path");

// Load environment variables
dotenv.config();

// ----------------------------
// ⭐ DATABASE CONNECTION ⭐
// ----------------------------
require("./db");   // This loads db.js and connects to MongoDB

// ----------------------------
// ⭐ MIDDLEWARE ⭐
// ----------------------------
app.use(express.json());

// CORS FIX (must be above routes)
app.use(cors());
app.options("*", cors());

// ----------------------------
// ⭐ ROUTES ⭐
// ----------------------------
app.use('/api/users', require('./routes/usersRoute'));
app.use('/api/cars', require('./routes/carsRoute'));
app.use('/api/bookings', require('./routes/bookingsRoute'));

// ----------------------------
// ⭐ PRODUCTION FRONTEND ⭐
// ----------------------------
if (process.env.NODE_ENV === "production") {
    app.use(express.static("client/build"));

    app.get("*", (req, res) => {
        res.sendFile(path.resolve(__dirname, "client", "build", "index.html"));
    });
}

// ----------------------------
// ⭐ START SERVER ⭐
// ----------------------------
const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
