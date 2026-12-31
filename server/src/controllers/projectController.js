const projectService = require("../services/projectService");

function getAllProjects(req, res) {
  const projects = projectService.getAllProjects();

  res.status(200).json({
    success: true,
    count: projects.length,
    data: projects,
  });
}

function getProjectById(req, res) {
  const projects = projectService.getProjectById(req.params.id);

  if (!projects) {
    return res.status(404).json({
      success: false,
      message: "Project not Found",
    });
  }

  res.status(200).json({
    success: "true",
    data: project,
  });
}

module.exports = {
  getAllProjects,
  getProjectById,
};
