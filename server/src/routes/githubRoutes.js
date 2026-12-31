const express = require("express");

const router = express.Router();

const githubController = require("../controllers/githubController");

router.get("/", githubController.getGithubProjects);

router.get("/featured", githubController.getFeaturedProjects);

module.exports = router;
