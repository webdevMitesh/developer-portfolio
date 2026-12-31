const featuredProjects = [
  {
    repoName: "smart-calculator",
    title: "Smart Calculator",
    description:
      "A modern calculator built using HTML, CSS and JavaScript with keyboard support and advanced calculation features.",
    image:
      "https://raw.githubusercontent.com/webdevMitesh/smart-calculator/main/ScreenShots/calculator.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    status: "Completed",
    featured: true,
    order: 1,
  },
  {
    repoName: "trello-lite",
    title: "Trello Lite",
    description:
      "A MERN stack task management application with drag-and-drop boards and real-time collaboration.",
    image: "/images/trello-lite.png",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Socket.IO"],
    status: "Completed",
    featured: true,
    order: 2,
  },
  {
    repoName: "groww-clone",
    title: "Groww Clone",
    description:
      "A stock market application with stock data, portfolio tracking and buy/sell functionality.",
    image: "/images/groww-clone.png",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    status: "In Progress",
    featured: true,
    order: 3,
  },
];

module.exports = featuredProjects;
