const express = require("express");
const router = express.Router();
const User = require("../models/userModel");

// LOGIN
router.post("/login", async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username, password });

        if (!user) {
            return res.status(400).json({ message: "Invalid username or password" });
        }

        res.send(user);

    } catch (error) {
        return res.status(500).json({ message: "Server error", error });
    }
});

// REGISTER
router.post("/register", async (req, res) => {
    try {
        const newuser = new User(req.body);
        await newuser.save();

        res.status(200).json({ message: "User registered successfully" });

    } catch (error) {
        return res.status(400).json({ message: "Registration failed", error });
    }
});

module.exports = router;
