
const express = require("express");
const router = express.Router();

const validateUrl = require("../middleware/validateUrl");
const { createShortUrl ,  getUrlStats } = require("../controllers/urlController");

// Create a shortened URL
router.post("/shorten", validateUrl, createShortUrl);

// Redirect to original URL
router.get("/:shortCode/stats",  getUrlStats);

module.exports = router;
