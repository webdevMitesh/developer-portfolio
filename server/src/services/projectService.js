const projects = require("../data/projects");

function getAllProjects() {
  return projects;
}

function getProjectById(id) {
  return projects.find((project) => project.id === Number(id));
}

module.exports = {
  getAllProjects,
  getProjectById,
};
