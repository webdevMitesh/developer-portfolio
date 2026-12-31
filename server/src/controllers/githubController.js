const githubService = require("../services/githubService");

async function getGithubProjects(req, res) {
  try {
    const repositories = await githubService.getGithubRepositories();

    const projects = repositories.map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      language: repo.language,
      github: repo.html_url,
      stars: repo.stargazers_counter,
      forks: repo.forks_count,
      updatedAt: repo.updated_at,
    }));

    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch (error) {
    console.error("GitHub API Error:", error.message);

    res.status(502).json({
      success: false,
      message: "Unable to Fetch the Github Repositories",
    });
  }
}

async function getFeaturedProjects(req, res) {
  try {
    const projects = await githubService.getFeaturedProjects();

    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch (error) {
    console.error("Featured Projects Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch featured projects",
    });
  }
}

module.exports = {
  getGithubProjects,
  getFeaturedProjects,
};
