const fs = require("fs");
const path = require("path");
const PDFDocument = require("pdfkit");

const outputPath = path.resolve(__dirname, "../client/public/resume.pdf");

const doc = new PDFDocument({
  size: "A4",
  margins: { top: 28, bottom: 28, left: 38, right: 38 },
});

const writeStream = fs.createWriteStream(outputPath);
doc.pipe(writeStream);

const primaryColor = "#1e293b";
const accentColor = "#2563eb";
const textColor = "#334155";
const mutedColor = "#64748b";
const dividerColor = "#cbd5e1";

function addSectionHeader(title) {
  doc.moveDown(0.35);
  doc
    .fillColor(accentColor)
    .fontSize(10)
    .font("Helvetica-Bold")
    .text(title.toUpperCase(), { characterSpacing: 0.8 });
  doc
    .strokeColor(dividerColor)
    .lineWidth(0.75)
    .moveTo(doc.x, doc.y + 1.5)
    .lineTo(557, doc.y + 1.5)
    .stroke();
  doc.moveDown(0.3);
}

// ---------------- HEADER ----------------
doc.fillColor(primaryColor).fontSize(20).font("Helvetica-Bold").text("Divya A", { align: "center" });
doc.moveDown(0.15);
doc
  .fillColor(mutedColor)
  .fontSize(8.5)
  .font("Helvetica")
  .text(
    "+91-7483090696  |  divya.a.0213@gmail.com  |  Bangalore Rural\nlinkedin.com/in/divya-a-4b00aa2a7  |  github.com/Divya-038  |  portfolio-divya-6b4b.vercel.app",
    { align: "center", lineGap: 1.5 }
  );

doc.moveDown(0.25);
doc.strokeColor(dividerColor).lineWidth(0.9).moveTo(38, doc.y).lineTo(557, doc.y).stroke();

// ---------------- CAREER OBJECTIVE ----------------
addSectionHeader("Career Objective");
doc
  .fillColor(textColor)
  .fontSize(8.8)
  .font("Helvetica")
  .text(
    "Motivated Computer Science Engineering student aspiring to be a Software Java Engineer, with a strong foundation in Java, object-oriented programming and problem-solving. Skilled in Java, Python, SQL, HTML, CSS and JavaScript, with hands-on experience in AI/ML, cloud computing and full-stack web development, and in using AI tools such as Claude to build faster. Eager to contribute to real-world Java software development projects.",
    { align: "justify", lineGap: 1.5 }
  );

// ---------------- EDUCATION ----------------
addSectionHeader("Education");
const eduRows = [
  {
    left: "R.L Jalappa Institute of Technology – B.E. in Computer Science and Engineering",
    right: "2027 | CGPA: 8.97",
  },
  {
    left: "Vidya Amruth PU College – Science (PCMCs)",
    right: "2023 | Percentage: 90.66%",
  },
  {
    left: "Karnataka Public School – Karnataka State Board (KSEEB)",
    right: "2021 | Percentage: 91.52%",
  },
];

eduRows.forEach((row) => {
  const y = doc.y;
  doc.fillColor(primaryColor).fontSize(8.8).font("Helvetica-Bold").text(row.left, 38, y, { width: 380 });
  doc.fillColor(textColor).fontSize(8.8).font("Helvetica").text(row.right, 415, y, { width: 142, align: "right" });
  doc.moveDown(0.15);
});
doc.x = 38;

// ---------------- SKILLS ----------------
addSectionHeader("Skills");
const skillLines = [
  ["Languages: ", "Java (Core Java, OOP), Python, C, SQL"],
  ["AI Tools: ", "Claude, ChatGPT, GitHub Copilot, Google Gemini"],
  ["Frontend: ", "HTML, CSS"],
  ["Backend: ", "Node.js, Express.js, RESTful APIs"],
  ["Databases: ", "MongoDB, DynamoDB, SQL, NoSQL"],
  ["Tools & Cloud: ", "Git, GitHub, AWS (Lambda, API Gateway, DynamoDB), Vercel, VS Code, Excel"],
  ["Core Strengths: ", "Debugging, Problem Solving, Communication, Teamwork, Continuous Learning"],
];

skillLines.forEach(([label, val]) => {
  doc.fillColor(primaryColor).fontSize(8.6).font("Helvetica-Bold").text(label, { continued: true });
  doc.fillColor(textColor).font("Helvetica").text(val, { lineGap: 1 });
});

// ---------------- CERTIFICATIONS ----------------
addSectionHeader("Certifications");
doc
  .fillColor(textColor)
  .fontSize(8.6)
  .font("Helvetica")
  .list(
    [
      "NPTEL Elite Certification – Introduction to Machine Learning, IIT Madras (Jan–Apr 2026): 12-week course, 63% consolidated score",
      "NPTEL Silver Certification – Cloud computing, IIT Madras (Jun–Dec 2026): 12-week course, 76% consolidated score",
      "Google Associate Cloud Engineer (Certification)",
      "Microsoft Azure Fundamentals (Certification)",
    ],
    { bulletRadius: 1.8, textIndent: 10, lineGap: 1 }
  );

// ---------------- EXPERIENCE ----------------
addSectionHeader("Experience");
doc.fillColor(primaryColor).fontSize(9).font("Helvetica-Bold").text("Cloud Computing Intern");
doc
  .fillColor(textColor)
  .fontSize(8.6)
  .font("Helvetica")
  .list(
    [
      "Gained practical knowledge of cloud concepts, deployment and storage; worked with Amazon S3, EC2, Lambda, API Gateway, DynamoDB and IAM to deploy and manage cloud-based applications.",
    ],
    { bulletRadius: 1.8, textIndent: 10, lineGap: 1 }
  );

// ---------------- PROJECTS ----------------
addSectionHeader("Projects");

const projects = [
  {
    title: "FloraShield – AI Plant Disease Detection & E-Commerce Platform",
    meta: "CNN, Deep Learning, REST APIs, AI Inference",
    bullets: [
      "Built a working AI feature: a CNN model that classifies uploaded plant leaf images and returns a confidence-scored disease diagnosis with crop-care guidance; achieves 98.7% accuracy across nine plant types.",
      "Designed a modular client-server architecture with REST APIs linking the frontend, database and an independent AI inference engine; implemented authentication, image upload and an admin interface.",
      "Developed the shop (categories, search, cart, checkout) and FloraBot, a multilingual AI chatbot for disease, care and product queries.",
      "Live Demo: portfolio-delta-drab-er2ghhk8.vercel.app",
    ],
  },
  {
    title: "TazajMart – Full-Stack E-Commerce Web Application",
    meta: "Node.js, Express, MongoDB, JavaScript | GitHub",
    bullets: [
      "Developed REST APIs for authentication, products and orders on MongoDB, supporting category filtering, cart, checkout and order tracking by Order ID.",
      "Implemented JWT authentication middleware with role-based access (Admin/User) and an admin dashboard for product CRUD and order status management.",
    ],
  },
  {
    title: "Serverless Employee Management System",
    meta: "AWS Lambda, API Gateway, DynamoDB, PowerShell | GitHub",
    bullets: [
      "Built a serverless employee management app using Lambda for backend logic, API Gateway for APIs and DynamoDB for data; cloud setup scripted in PowerShell.",
    ],
  },
  {
    title: "AI-Based Personalized Trip Planner",
    meta: "AI Application",
    bullets: [
      "Developed an AI application that generates personalized travel plans (destinations, itineraries, activities) from user budget, location and interests.",
    ],
  },
];

projects.forEach((proj) => {
  doc.fillColor(primaryColor).fontSize(8.8).font("Helvetica-Bold").text(proj.title, { continued: true });
  doc.fillColor(mutedColor).fontSize(8.3).font("Helvetica-Oblique").text(`  |  ${proj.meta}`);
  doc.fillColor(textColor).fontSize(8.5).font("Helvetica").list(proj.bullets, {
    bulletRadius: 1.8,
    textIndent: 10,
    lineGap: 0.8,
  });
  doc.moveDown(0.15);
});

// ---------------- ACHIEVEMENTS ----------------
addSectionHeader("Achievements");
doc
  .fillColor(textColor)
  .fontSize(8.6)
  .font("Helvetica")
  .list(
    ["GeeksforGeeks Campus Mantri: promoted technical learning, organized coding events and boosted student engagement."],
    { bulletRadius: 1.8, textIndent: 10, lineGap: 1 }
  );

// ---------------- LANGUAGES ----------------
addSectionHeader("Languages");
doc.fillColor(textColor).fontSize(8.8).font("Helvetica").text("English, Kannada, Telugu");

doc.end();

writeStream.on("finish", () => {
  console.log("PDF generated successfully at: " + outputPath);
});
