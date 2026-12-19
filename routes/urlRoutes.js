
const express = require("express");
const router = express.Router();

const validateUrl = require("../middleware/validateUrl");
const { createShortUrl ,  getUrlStats,  getAllUrls } = require("../controllers/urlController");

// Create a shortened URL
router.post("/shorten", validateUrl, createShortUrl);

// Redirect to original URL
router.get("/:shortCode/stats",  getUrlStats);

// Get the latest 10 shortened URLs
router.get("/", getAllUrls);

module.exports = router;
