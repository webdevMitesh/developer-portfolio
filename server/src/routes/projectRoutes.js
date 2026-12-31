const express = require("express");
const router = express.Router();

const projectController = require("../controllers/projectController");

// GET all projects
router.get("/", projectController.getAllProjects);

// GET all project by Id
router.get("/:id", projectController.getProjectById);

module.exports = router;
