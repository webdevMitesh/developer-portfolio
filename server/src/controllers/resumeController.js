const resumeService = require("../services/resumeService");

function getResume(req, res) {
  const resume = resumeService.getResume();

  res.status(200).json({
    success: true,
    data: resume,
  });
}

const resumePdfService = require("../services/resumePdfService");

function downloadResume(req, res) {
  try {
    resumePdfService.generateResumePDF(res);
  } catch (error) {
    console.error("Resume PDF Error:", error.message);
    console.error("Resume PDF Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to generate resume PDF",
    });
  }
}

module.exports = {
  getResume,
  downloadResume,
};
