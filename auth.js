const express = require("express");
const router = express.Router();
const { v4: uuidv4 } = require("uuid");

// Temporary Memory Storage
const users = [];

// Plans
const plans = {
    Basic: {
        price: 99,
        requests: 10000
    },
    Pro: {
        price: 299,
        requests: 100000
    },
    Business: {
        price: 999,
        requests: 1000000
    }
};

// ======================
// Register
// ======================
router.post("/register", (req, res) => {
    const { name, email, plan } = req.body;

    if (!name || !email || !plan) {
        return res.status(400).json({
            success: false,
            message: "Name, Email and Plan are required"
        });
    }

    if (!plans[plan]) {
        return res.status(400).json({
            success: false,
            message: "Invalid Plan"
        });
    }

    // Check Existing User
    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        return res.status(400).json({
            success: false,
            message: "Email already registered"
        });
    }

    const apiKey = uuidv4();

    const user = {
        id: uuidv4(),
        name,
        email,
        apiKey,
        plan,
        price: plans[plan].price,
        requestLimit: plans[plan].requests,
        createdAt: new Date()
    };

    users.push(user);

    res.json({
        success: true,
        message: "Registration Successful",
        user
    });
});

// ======================
// Login
// ======================
router.post("/login", (req, res) => {

    const { email } = req.body;

    if (!email) {
        return res.status(400).json({
            success: false,
            message: "Email is required"
        });
    }

    const user = users.find(u => u.email === email);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User Not Found"
        });
    }

    res.json({
        success: true,
        message: "Login Successful",
        user
    });
});

// ======================
// Get Plans
// ======================
router.get("/plans", (req, res) => {
    res.json(plans);
});

// ======================
// View Users (Testing)
// ======================
router.get("/users", (req, res) => {
    res.json(users);
});

module.exports = router;