const fs = require("fs");
const path = require("path");
const PDFDocument = require("pdfkit");

const outputPath = path.resolve(__dirname, "../client/public/resume.pdf");

// Create document with standard margins
const doc = new PDFDocument({
  size: "A4",
  margins: { top: 36, bottom: 36, left: 45, right: 45 },
});

const writeStream = fs.createWriteStream(outputPath);
doc.pipe(writeStream);

const primaryColor = "#1e293b"; // Slate 800
const accentColor = "#2563eb";  // Blue 600
const textColor = "#334155";    // Slate 700
const mutedColor = "#64748b";   // Slate 500
const dividerColor = "#cbd5e1"; // Slate 300

// Helper for section headings
function addSectionHeader(title) {
  doc.moveDown(0.5);
  doc.fillColor(accentColor).fontSize(11).font("Helvetica-Bold").text(title.toUpperCase(), { characterSpacing: 1 });
  doc.strokeColor(dividerColor).lineWidth(0.75).moveTo(doc.x, doc.y + 2).lineTo(550, doc.y + 2).stroke();
  doc.moveDown(0.4);
}

// ---------------- HEADER ----------------
doc.fillColor(primaryColor).fontSize(22).font("Helvetica-Bold").text("DIVYA A", { align: "center" });
doc.fillColor(accentColor).fontSize(12).font("Helvetica").text("Software Engineer", { align: "center" });

doc.moveDown(0.3);
doc.fillColor(mutedColor).fontSize(9).font("Helvetica").text(
  "Email: divya.a.0213@gmail.com   |   Phone: +91-7483090696   |   GitHub: github.com/Divya-038\nLinkedIn: linkedin.com/in/divya-a-4b00aa2a7   |   Location: Chikkaballapur, Karnataka - 561209",
  { align: "center", lineGap: 2 }
);

doc.moveDown(0.4);
doc.strokeColor(dividerColor).lineWidth(1).moveTo(45, doc.y).lineTo(550, doc.y).stroke();

// ---------------- PROFESSIONAL SUMMARY ----------------
addSectionHeader("Career Objective");
doc.fillColor(textColor).fontSize(9.5).font("Helvetica").text(
  "Computer Science Engineering student with a strong foundation in Python, software development, cloud technologies, databases, and problem-solving. Eager to contribute technical skills to a dynamic engineering team through an internship or entry-level software engineering role.",
  { align: "justify", lineGap: 2 }
);

// ---------------- EDUCATION ----------------
addSectionHeader("Education");

// B.E
doc.fillColor(primaryColor).fontSize(10).font("Helvetica-Bold").text("R.L. Jalappa Institute of Technology (RLJIT)", { continued: true });
doc.fillColor(mutedColor).fontSize(9).font("Helvetica").text("  —  Chikkaballapur, Karnataka", { continued: true });
doc.fillColor(accentColor).fontSize(9).font("Helvetica-Bold").text("          2022 – 2026", { align: "right" });
doc.fillColor(textColor).fontSize(9).font("Helvetica").text("Bachelor of Engineering in Computer Science and Engineering", { continued: true });
doc.fillColor(primaryColor).fontSize(9).font("Helvetica-Bold").text("   |   CGPA: 8.97 / 10");
doc.moveDown(0.3);

// PU College
doc.fillColor(primaryColor).fontSize(10).font("Helvetica-Bold").text("Vidya Amruth PU College", { continued: true });
doc.fillColor(mutedColor).fontSize(9).font("Helvetica").text("  —  Karnataka", { continued: true });
doc.fillColor(accentColor).fontSize(9).font("Helvetica-Bold").text("          2020 – 2022", { align: "right" });
doc.fillColor(textColor).fontSize(9).font("Helvetica").text("Pre-University Course (PCMB) — Science", { continued: true });
doc.fillColor(primaryColor).fontSize(9).font("Helvetica-Bold").text("   |   Percentage: 90.66%");
doc.moveDown(0.3);

// School
doc.fillColor(primaryColor).fontSize(10).font("Helvetica-Bold").text("Karnataka Public School", { continued: true });
doc.fillColor(mutedColor).fontSize(9).font("Helvetica").text("  —  KSEEB", { continued: true });
doc.fillColor(accentColor).fontSize(9).font("Helvetica-Bold").text("          2019 – 2020", { align: "right" });
doc.fillColor(textColor).fontSize(9).font("Helvetica").text("Secondary School Leaving Certificate (SSLC)", { continued: true });
doc.fillColor(primaryColor).fontSize(9).font("Helvetica-Bold").text("   |   Percentage: 91.52%");

// ---------------- TECHNICAL SKILLS ----------------
addSectionHeader("Technical Skills");
doc.fillColor(primaryColor).fontSize(9.5).font("Helvetica-Bold").text("Programming Languages: ", { continued: true });
doc.fillColor(textColor).font("Helvetica").text("Python, Java, C");

doc.fillColor(primaryColor).fontSize(9.5).font("Helvetica-Bold").text("Web Technologies: ", { continued: true });
doc.fillColor(textColor).font("Helvetica").text("HTML, CSS, JavaScript");

doc.fillColor(primaryColor).fontSize(9.5).font("Helvetica-Bold").text("Databases: ", { continued: true });
doc.fillColor(textColor).font("Helvetica").text("SQL, NoSQL");

doc.fillColor(primaryColor).fontSize(9.5).font("Helvetica-Bold").text("Cloud & Developer Tools: ", { continued: true });
doc.fillColor(textColor).font("Helvetica").text("AWS, Git, GitHub, VS Code, Microsoft Excel");

// ---------------- PROJECTS ----------------
addSectionHeader("Projects");
doc.fillColor(primaryColor).fontSize(10).font("Helvetica-Bold").text("AI-Based Personalized Trip Planner", { continued: true });
doc.fillColor(mutedColor).fontSize(8.5).font("Helvetica-Oblique").text("  |  Python, Machine Learning, AI, Algorithms");
doc.fillColor(textColor).fontSize(9).font("Helvetica").list([
  "Developed an intelligent application generating personalized travel itineraries according to user budget, destination, and interests.",
  "Engineered recommendation heuristics to curate activities, accommodations, and schedules for seamless travel experiences.",
], { bulletRadius: 2, textIndent: 12, lineGap: 1 });

// ---------------- CERTIFICATIONS ----------------
addSectionHeader("Certifications");
doc.fillColor(textColor).fontSize(9).font("Helvetica").list([
  "Introduction to Machine Learning — NPTEL / IIT Madras (Elite Certification, Score: 63%, Jan–Apr 2026)",
  "Google Associate Cloud Engineer — Google Cloud",
  "Microsoft Azure Fundamentals — Microsoft",
], { bulletRadius: 2, textIndent: 12, lineGap: 2 });

// ---------------- ACHIEVEMENTS & ACTIVITIES ----------------
addSectionHeader("Achievements & Leadership");
doc.fillColor(textColor).fontSize(9).font("Helvetica").list([
  'Hackathon Participant: "career roadmap" — collaborated on building innovative technical solutions.',
  "GeeksforGeeks Campus Mantri — represented GeeksforGeeks on campus by promoting technical learning initiatives, organizing coding events, and increasing student engagement.",
], { bulletRadius: 2, textIndent: 12, lineGap: 2 });

// ---------------- LANGUAGES ----------------
addSectionHeader("Languages");
doc.fillColor(textColor).fontSize(9.5).font("Helvetica").text("English, Kannada, Telugu");

doc.end();

writeStream.on("finish", () => {
  console.log("PDF generated successfully at: " + outputPath);
});
