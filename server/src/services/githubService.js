const axios = require("axios");

const GITHUB_USERNAME = "webdevMitesh";

async function getGithubRepositories() {
  const response = await axios.get(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos`,
    {
      params: {
        sort: "updated",
        per_page: 100,
      },
    },
  );

  return response.data;
}

const featuredProjects = require("../data/featuredProjects");

async function getFeaturedProjects() {
  const repositories = await getGithubRepositories();

  const featured = featuredProjects.map((project) => {
    const repo = repositories.find(
      (repositories) =>
        repositories.name.toLowerCase() === project.repoName.toLowerCase(),
    );

    if (!repo) {
      return null;
    }

    return {
      ...project,
      github: repo.html_url,
      language: repo.language,
      stars: repo.stargazers_count,
      updatedAt: repo.updated_at,
    };
  });
  return featured
    .filter(Boolean)
    .filter((project) => project.featured)
    .sort((a, b) => a.order - b.order);
}

module.exports = {
  getGithubRepositories,
  getFeaturedProjects,
};
