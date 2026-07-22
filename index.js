require("dotenv").config();

const express = require("express");
const config = require("./config/config");

const app = express();

app.use(express.json());

// Home
app.get("/", (req, res) => {
    res.json({
        success: true,
        name: config.API_NAME,
        version: config.API_VERSION,
        message: "Welcome to NEXIVORA API"
    });
});

// API Routes
app.use("/api", require("./routes/api"));

// Auth Routes
app.use("/auth", require("./routes/auth"));

app.listen(config.PORT, () => {
    console.log(`${config.API_NAME} running on http://localhost:${config.PORT}`);
});