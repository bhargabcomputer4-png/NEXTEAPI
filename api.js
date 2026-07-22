const express = require("express");
const router = express.Router();

const apiKey = require("../middleware/apiKey");

router.get("/user", apiKey, (req, res) => {
    res.json({
        success: true,
        data: {
            name: "Demo User",
            plan: "Premium"
        }
    });
});

module.exports = router;
