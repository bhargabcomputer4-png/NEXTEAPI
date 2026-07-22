const API_KEY = "NEXIVORA_DEMO_123";

module.exports = (req, res, next) => {
    const key = req.query.apikey;

    if (key !== API_KEY) {
        return res.status(401).json({
            success: false,
            message: "Invalid API Key"
        });
    }

    next();
};
