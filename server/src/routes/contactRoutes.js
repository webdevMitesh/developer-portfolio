const express = require("express");
const router = express.Router();

const contactController = require("../controllers/contactController");
const contactLimiter = require("../middleware/contactLimiter");

// Submit contact form with rate limiting
router.post("/", contactLimiter, contactController.submitContactForm);

module.exports = router;
