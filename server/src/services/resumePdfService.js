// const PDFDocument = require("pdfkit");
// const resume = require("../data/resume");

// const PAGE = {
//   width: 595.28,
//   height: 841.89,
//   left: 50,
//   right: 50,
//   top: 45,
//   bottom: 65,
// };

// const COLORS = {
//   primary: "#2537D5",
//   dark: "#172554",
//   text: "#334155",
//   muted: "#64748B",
//   line: "#CBD5E1",
// };

// function generateResumePDF(res) {
//   const doc = new PDFDocument({
//     size: "A4",
//     margins: {
//       top: PAGE.top,
//       bottom: PAGE.bottom,
//       left: PAGE.left,
//       right: PAGE.right,
//     },
//     bufferPages: true,
//   });

//   res.setHeader("Content-Type", "application/pdf");
//   res.setHeader(
//     "Content-Disposition",
//     'attachment; filename="Mitesh-Resume.pdf"',
//   );

//   doc.pipe(res);

//   const originalAddPage = doc.addPage.bind(doc);

//   doc.addPage = function (...args) {
//     console.log("PDF PAGE CREATED");
//     console.trace("Page creation location");

//     return originalAddPage(...args);
//   };

//   // =====================================
//   // HELPER FUNCTIONS
//   // =====================================

//   function checkSpace(requiredHeight = 50) {
//     const bottomLimit = PAGE.height - PAGE.bottom;

//     if (doc.y + requiredHeight > bottomLimit) {
//       console.log("Adding new page:", {
//         currentY: doc.y,
//         requiredHeight,
//         bottomLimit,
//         page: doc.bufferedPageRange().count,
//       });

//       doc.addPage();

//       doc.x = PAGE.left;
//       doc.y = PAGE.top;
//     }
//   }

//   function addSection(title) {
//     checkSpace(40);

//     doc.moveDown(0.6);

//     doc
//       .font("Helvetica-Bold")
//       .fontSize(11)
//       .fillColor(COLORS.primary)
//       .text(title.toUpperCase());

//     doc.moveDown(0.35);

//     doc
//       .strokeColor(COLORS.line)
//       .lineWidth(0.7)
//       .moveTo(PAGE.left, doc.y)
//       .lineTo(PAGE.width - PAGE.right, doc.y)
//       .stroke();

//     doc.moveDown(0.5);
//   }

//   function addProfileLinks() {
//     const links = [
//       {
//         label: "GitHub",
//         url: resume.personalInfo.github,
//       },
//       {
//         label: "LinkedIn",
//         url: resume.personalInfo.linkedin,
//       },
//       {
//         label: "Portfolio",
//         url: resume.personalInfo.portfolio,
//       },
//     ].filter((item) => item.url);

//     if (links.length === 0) return;

//     const gap = 18;

//     doc.font("Helvetica").fontSize(8);

//     const widths = links.map((item) => doc.widthOfString(item.label));

//     const totalWidth =
//       widths.reduce((sum, width) => sum + width, 0) + gap * (links.length - 1);

//     let x = (PAGE.width - totalWidth) / 2;
//     const y = doc.y;

//     links.forEach((item, index) => {
//       doc.fillColor(COLORS.primary).text(item.label, x, y, {
//         link: item.url,
//         underline: true,
//         lineBreak: false,
//       });

//       x += widths[index] + gap;
//     });

//     doc.x = PAGE.left;
//     doc.y = y + 12;
//   }

//   function addFooter() {
//     const range = doc.bufferedPageRange();

//     for (let i = 0; i < range.count; i++) {
//       doc.switchToPage(range.start + i);

//       const footerY = PAGE.height - 38;

//       // Temporarily allow footer content inside the bottom margin
//       const originalBottomMargin = doc.page.margins.bottom;
//       doc.page.margins.bottom = 20;

//       doc.save();

//       // Footer separator
//       doc
//         .strokeColor(COLORS.line)
//         .lineWidth(0.5)
//         .moveTo(PAGE.left, footerY - 10)
//         .lineTo(PAGE.width - PAGE.right, footerY - 10)
//         .stroke();

//       // Footer text
//       doc
//         .font("Helvetica")
//         .fontSize(8)
//         .fillColor(COLORS.muted)
//         .text(
//           `Mitesh | Full Stack MERN Developer | Page ${i + 1} of ${range.count}`,
//           PAGE.left,
//           footerY,
//           {
//             width: PAGE.width - PAGE.left - PAGE.right,
//             align: "center",
//             lineBreak: false,
//           },
//         );

//       doc.restore();

//       // Restore original margin
//       doc.page.margins.bottom = originalBottomMargin;
//     }
//   }

//   // =====================================
//   // HEADER
//   // =====================================

//   doc
//     .font("Helvetica-Bold")
//     .fontSize(26)
//     .fillColor(COLORS.dark)
//     .text((resume.personalInfo.name || "Mitesh").toUpperCase(), {
//       align: "center",
//     });

//   doc.moveDown(0.2);

//   doc
//     .font("Helvetica")
//     .fontSize(11)
//     .fillColor(COLORS.primary)
//     .text(resume.personalInfo.title || "", { align: "center" });

//   doc.moveDown(0.45);

//   const contactDetails = [
//     resume.personalInfo.location,
//     resume.personalInfo.email,
//     resume.personalInfo.phone,
//   ].filter(Boolean);

//   doc
//     .font("Helvetica")
//     .fontSize(8)
//     .fillColor(COLORS.muted)
//     .text(contactDetails.join("  |  "), {
//       align: "center",
//     });

//   doc.moveDown(0.3);

//   addProfileLinks();

//   // =====================================
//   // PROFESSIONAL SUMMARY
//   // =====================================

//   addSection("Professional Summary");

//   doc
//     .font("Helvetica")
//     .fontSize(9)
//     .fillColor(COLORS.text)
//     .text(resume.summary || "", {
//       lineGap: 3,
//       align: "left",
//     });

//   // =====================================
//   // TECHNICAL SKILLS
//   // =====================================

//   addSection("Technical Skills");

//   Object.entries(resume.skills || {}).forEach(([category, skills]) => {
//     checkSpace(25);

//     doc
//       .font("Helvetica-Bold")
//       .fontSize(9)
//       .fillColor(COLORS.dark)
//       .text(`${category.toUpperCase()}: `, {
//         continued: true,
//       });

//     doc
//       .font("Helvetica")
//       .fontSize(9)
//       .fillColor(COLORS.text)
//       .text(Array.isArray(skills) ? skills.join(", ") : "");

//     doc.moveDown(0.15);
//   });

//   // =====================================
//   // EXPERIENCE
//   // =====================================

//   if (Array.isArray(resume.experience) && resume.experience.length > 0) {
//     addSection("Experience");

//     resume.experience.forEach((item) => {
//       checkSpace(55);

//       doc
//         .font("Helvetica-Bold")
//         .fontSize(10)
//         .fillColor(COLORS.dark)
//         .text(item.role || item.position || "");

//       const experienceDetails = [item.company, item.duration]
//         .filter(Boolean)
//         .join(" | ");

//       if (experienceDetails) {
//         doc
//           .font("Helvetica")
//           .fontSize(9)
//           .fillColor(COLORS.muted)
//           .text(experienceDetails);
//       }

//       if (item.description) {
//         doc
//           .font("Helvetica")
//           .fontSize(9)
//           .fillColor(COLORS.text)
//           .text(item.description, {
//             lineGap: 2,
//           });
//       }

//       doc.moveDown(0.4);
//     });
//   }

//   // =====================================
//   // PROJECTS
//   // =====================================

//   if (Array.isArray(resume.projects) && resume.projects.length > 0) {
//     addSection("Projects");

//     resume.projects.forEach((project) => {
//       checkSpace(65);

//       doc
//         .font("Helvetica-Bold")
//         .fontSize(10)
//         .fillColor(COLORS.dark)
//         .text(project.name || "Project");

//       doc.moveDown(0.15);

//       doc
//         .font("Helvetica")
//         .fontSize(9)
//         .fillColor(COLORS.text)
//         .text(project.description || "", {
//           lineGap: 2,
//         });

//       doc.moveDown(0.2);

//       if (Array.isArray(project.technologies)) {
//         doc
//           .font("Helvetica-Bold")
//           .fontSize(8)
//           .fillColor(COLORS.muted)
//           .text("Technologies: ", {
//             continued: true,
//           });

//         doc
//           .font("Helvetica")
//           .fontSize(8)
//           .fillColor(COLORS.text)
//           .text(project.technologies.join(", "));
//       }

//       if (project.github) {
//         doc
//           .font("Helvetica")
//           .fontSize(8)
//           .fillColor(COLORS.primary)
//           .text("View on GitHub", {
//             link: project.github,
//             underline: true,
//           });
//       }

//       doc.moveDown(0.4);
//     });
//   }

//   // =====================================
//   // EDUCATION
//   // =====================================

//   if (Array.isArray(resume.education) && resume.education.length > 0) {
//     addSection("Education");

//     resume.education.forEach((education) => {
//       checkSpace(45);

//       doc
//         .font("Helvetica-Bold")
//         .fontSize(9)
//         .fillColor(COLORS.dark)
//         .text(education.degree || "");

//       const educationDetails = [education.institution, education.graduationYear]
//         .filter(Boolean)
//         .join(" | ");

//       if (educationDetails) {
//         doc
//           .font("Helvetica")
//           .fontSize(9)
//           .fillColor(COLORS.muted)
//           .text(educationDetails);
//       }

//       doc.moveDown(0.3);
//     });
//   }

//   // =====================================
//   // FOOTER
//   // =====================================

//   addFooter();

//   // Finish PDF
//   doc.end();
// }

// module.exports = {
//   generateResumePDF,
// };

const PDFDocument = require("pdfkit");
const resume = require("../data/resume");

// =====================================
// PAGE CONFIGURATION
// =====================================

const PAGE = {
  width: 595.28,
  height: 841.89,
  left: 48,
  right: 48,
  top: 42,
  bottom: 55,
};

const CONTENT_WIDTH = PAGE.width - PAGE.left - PAGE.right;

const COLORS = {
  primary: "#2537D5",
  dark: "#172554",
  text: "#334155",
  muted: "#64748B",
  line: "#CBD5E1",
};

// =====================================
// MAIN PDF GENERATOR
// =====================================

function generateResumePDF(res) {
  const doc = new PDFDocument({
    size: "A4",
    margin: {
      top: PAGE.top,
      bottom: PAGE.bottom,
      left: PAGE.left,
      right: PAGE.right,
    },
    bufferPages: true,
  });

  res.setHeader("Content-Type", "application/pdf");

  res.setHeader(
    "Content-Disposition",
    'attachment; filename="Mitesh-Resume.pdf"',
  );

  doc.pipe(res);

  // =====================================
  // HELPER: RESET TEXT STYLE
  // =====================================

  function setTextStyle(font, size, color) {
    doc.font(font).fontSize(size).fillColor(color);
  }

  // =====================================
  // HELPER: PAGE SPACE CHECK
  // =====================================

  function checkSpace(height = 40) {
    const bottomLimit = PAGE.height - PAGE.bottom;

    if (doc.y + height > bottomLimit) {
      doc.addPage();

      doc.x = PAGE.left;
      doc.y = PAGE.top;
    }
  }

  // =====================================
  // HELPER: SECTION HEADING
  // =====================================

  function addSection(title) {
    checkSpace(35);

    doc.moveDown(0.55);

    setTextStyle("Helvetica-Bold", 11, COLORS.primary);

    doc.text(title.toUpperCase());

    doc.moveDown(0.3);

    const lineY = doc.y;

    doc
      .strokeColor(COLORS.line)
      .lineWidth(0.7)
      .moveTo(PAGE.left, lineY)
      .lineTo(PAGE.width - PAGE.right, lineY)
      .stroke();

    doc.moveDown(0.45);
  }

  // =====================================
  // HELPER: PROFILE LINKS
  // =====================================

  function addProfileLinks() {
    const links = [
      {
        label: "GitHub",
        url: resume.personalInfo.github,
      },
      {
        label: "LinkedIn",
        url: resume.personalInfo.linkedin,
      },
      {
        label: "Portfolio",
        url: resume.personalInfo.portfolio,
      },
    ].filter((item) => item.url);

    if (!links.length) return;

    setTextStyle("Helvetica", 8, COLORS.primary);

    const separator = "  |  ";

    const separatorWidth = doc.widthOfString(separator);

    const widths = links.map((item) => doc.widthOfString(item.label));

    const totalWidth =
      widths.reduce((sum, width) => sum + width, 0) +
      separatorWidth * (links.length - 1);

    let x = (PAGE.width - totalWidth) / 2;
    const y = doc.y;

    links.forEach((item, index) => {
      doc.text(item.label, x, y, {
        link: item.url,
        underline: true,
        lineBreak: false,
      });

      x += widths[index];

      if (index < links.length - 1) {
        doc.fillColor(COLORS.muted).text(separator, x, y, {
          lineBreak: false,
        });

        x += separatorWidth;
      }
    });

    doc.x = PAGE.left;
    doc.y = y + 13;
  }

  // =====================================
  // HELPER: FOOTER
  // =====================================

  function addFooter() {
    const range = doc.bufferedPageRange();

    for (let i = 0; i < range.count; i++) {
      doc.switchToPage(range.start + i);

      const footerY = PAGE.height - 35;

      const originalBottomMargin = doc.page.margins.bottom;

      // Allow footer text in the footer region
      doc.page.margins.bottom = 10;

      doc.save();

      doc
        .strokeColor(COLORS.line)
        .lineWidth(0.5)
        .moveTo(PAGE.left, footerY - 9)
        .lineTo(PAGE.width - PAGE.right, footerY - 9)
        .stroke();

      setTextStyle("Helvetica", 8, COLORS.muted);

      doc.text(
        `Mitesh | Full Stack MERN Developer | Page ${i + 1} of ${range.count}`,
        PAGE.left,
        footerY,
        {
          width: CONTENT_WIDTH,
          align: "center",
          lineBreak: false,
        },
      );

      doc.restore();

      doc.page.margins.bottom = originalBottomMargin;
    }
  }

  // =====================================
  // HEADER
  // =====================================

  setTextStyle("Helvetica-Bold", 25, COLORS.dark);

  doc.text((resume.personalInfo.name || "Mitesh").toUpperCase(), {
    align: "center",
  });

  doc.moveDown(0.15);

  setTextStyle("Helvetica", 11, COLORS.primary);

  doc.text(resume.personalInfo.title || "", {
    align: "center",
  });

  doc.moveDown(0.4);

  const contactDetails = [
    resume.personalInfo.location,
    resume.personalInfo.email,
    resume.personalInfo.phone,
  ].filter(Boolean);

  setTextStyle("Helvetica", 8, COLORS.muted);

  doc.text(contactDetails.join("  |  "), {
    align: "center",
  });

  doc.moveDown(0.3);

  addProfileLinks();

  // =====================================
  // PROFESSIONAL SUMMARY
  // =====================================

  addSection("Professional Summary");

  setTextStyle("Helvetica", 9, COLORS.text);

  doc.text(resume.summary || "", {
    width: CONTENT_WIDTH,
    lineGap: 2,
    align: "left",
  });

  // =====================================
  // TECHNICAL SKILLS
  // =====================================

  addSection("Technical Skills");

  Object.entries(resume.skills || {}).forEach(([category, skills]) => {
    checkSpace(22);

    const skillList = Array.isArray(skills) ? skills.join(", ") : "";

    setTextStyle("Helvetica-Bold", 9, COLORS.dark);

    doc.text(`${category.toUpperCase()}: `, {
      continued: true,
    });

    setTextStyle("Helvetica", 9, COLORS.text);

    doc.text(skillList);

    doc.moveDown(0.15);
  });

  // =====================================
  // EXPERIENCE
  // =====================================

  if (Array.isArray(resume.experience) && resume.experience.length > 0) {
    addSection("Experience");

    resume.experience.forEach((item) => {
      checkSpace(45);

      setTextStyle("Helvetica-Bold", 10, COLORS.dark);

      doc.text(item.role || item.position || "");

      const details = [item.company, item.duration].filter(Boolean).join(" | ");

      if (details) {
        setTextStyle("Helvetica", 9, COLORS.muted);

        doc.text(details);
      }

      if (item.description) {
        setTextStyle("Helvetica", 9, COLORS.text);

        doc.text(item.description, {
          width: CONTENT_WIDTH,
          lineGap: 2,
        });
      }

      doc.moveDown(0.35);
    });
  }

  // =====================================
  // PROJECTS
  // =====================================

  if (Array.isArray(resume.projects) && resume.projects.length > 0) {
    addSection("Projects");

    resume.projects.forEach((project) => {
      checkSpace(55);

      setTextStyle("Helvetica-Bold", 10, COLORS.dark);

      doc.text(project.name || "Project");

      doc.moveDown(0.1);

      setTextStyle("Helvetica", 9, COLORS.text);

      doc.text(project.description || "", {
        width: CONTENT_WIDTH,
        lineGap: 2,
      });

      if (Array.isArray(project.technologies)) {
        doc.moveDown(0.15);

        setTextStyle("Helvetica-Bold", 8, COLORS.muted);

        doc.text("Technologies: ", {
          continued: true,
        });

        setTextStyle("Helvetica", 8, COLORS.text);

        doc.text(project.technologies.join(", "));
      }

      if (project.github) {
        doc.moveDown(0.1);

        setTextStyle("Helvetica", 8, COLORS.primary);

        doc.text("View on GitHub", {
          link: project.github,
          underline: true,
        });
      }

      doc.moveDown(0.35);
    });
  }

  // =====================================
  // EDUCATION
  // =====================================

  if (Array.isArray(resume.education) && resume.education.length > 0) {
    addSection("Education");

    resume.education.forEach((education) => {
      checkSpace(35);

      setTextStyle("Helvetica-Bold", 9, COLORS.dark);

      doc.text(education.degree || "");

      const details = [education.institution, education.graduationYear]
        .filter(Boolean)
        .join(" | ");

      if (details) {
        setTextStyle("Helvetica", 9, COLORS.muted);

        doc.text(details);
      }

      doc.moveDown(0.25);
    });
  }

  // =====================================
  // FOOTER
  // =====================================

  addFooter();

  // =====================================
  // FINALIZE
  // =====================================

  doc.end();
}

module.exports = {
  generateResumePDF,
};
