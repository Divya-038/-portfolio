// Seeds the database with an initial admin user and Divya A's portfolio data.
//
// Run with: npm run seed  (from the /server folder)
//
// Safe to re-run: it clears existing collections before inserting.

require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");

const User = require("../models/User");
const Project = require("../models/Project");
const Skill = require("../models/Skill");
const Education = require("../models/Education");
const Experience = require("../models/Experience");
const Certification = require("../models/Certification");
const Profile = require("../models/Profile");

const seedData = async (isStandalone = false) => {
  if (isStandalone) {
    await connectDB();
  }

  console.log("Clearing existing data...");
  await Promise.all([
    User.deleteMany({}),
    Project.deleteMany({}),
    Skill.deleteMany({}),
    Education.deleteMany({}),
    Experience.deleteMany({}),
    Certification.deleteMany({}),
    Profile.deleteMany({}),
  ]);

  console.log("Creating admin user...");
  await User.create({
    name: process.env.ADMIN_NAME || "Admin User",
    email: (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase(),
    password: process.env.ADMIN_PASSWORD || "ChangeMe123!",
  });

  console.log("Creating profile...");
  await Profile.create({
    name: "Divya A",
    role: "Aspiring Software Java Engineer",
    tagline:
      "Motivated Computer Science Engineering student skilled in Java, Python, SQL, full-stack web development, AI/ML, and cloud computing.",
    about:
      "Motivated Computer Science Engineering student aspiring to be a Software Java Engineer, with a strong foundation in Java, object-oriented programming, and problem-solving.\n\nSkilled in Java, Python, SQL, HTML, CSS, and JavaScript, with hands-on experience in AI/ML, cloud computing, and full-stack web development, and in using AI tools such as Claude to build faster.\n\nEager to contribute to real-world Java software development projects.",
    profileImage: "/profile.png",
    resumeUrl: "/resume.pdf",
    email: "divya.a.0213@gmail.com",
    phone: "+91-7483090696",
    github: "https://github.com/Divya-038",
    linkedin: "https://www.linkedin.com/in/divya-a-4b00aa2a7",
    portfolioUrl: "https://portfolio-divya-6b4b.vercel.app",
    location: "Bangalore Rural",
    stats: [
      { label: "CGPA", value: "8.97" },
      { label: "Projects", value: "4" },
      { label: "Certifications", value: "4" },
      { label: "Internships", value: "1" },
    ],
  });

  console.log("Creating skills...");
  await Skill.insertMany([
    // Languages
    { name: "Java (Core Java, OOP)", category: "Languages", level: 85 },
    { name: "Python", category: "Languages", level: 80 },
    { name: "C", category: "Languages", level: 70 },
    { name: "SQL", category: "Languages", level: 75 },
    // AI Tools
    { name: "Claude", category: "AI Tools", level: 85 },
    { name: "ChatGPT", category: "AI Tools", level: 85 },
    { name: "GitHub Copilot", category: "AI Tools", level: 80 },
    { name: "Google Gemini", category: "AI Tools", level: 80 },
    // Frontend
    { name: "HTML", category: "Frontend", level: 85 },
    { name: "CSS", category: "Frontend", level: 80 },
    { name: "JavaScript", category: "Frontend", level: 75 },
    // Backend
    { name: "Node.js", category: "Backend", level: 75 },
    { name: "Express.js", category: "Backend", level: 75 },
    { name: "RESTful APIs", category: "Backend", level: 80 },
    // Databases
    { name: "MongoDB", category: "Databases", level: 75 },
    { name: "DynamoDB", category: "Databases", level: 75 },
    { name: "SQL", category: "Databases", level: 75 },
    { name: "NoSQL", category: "Databases", level: 75 },
    // Tools & Cloud
    { name: "Git", category: "Tools & Cloud", level: 80 },
    { name: "GitHub", category: "Tools & Cloud", level: 80 },
    { name: "AWS (Lambda, API Gateway, DynamoDB)", category: "Tools & Cloud", level: 80 },
    { name: "Vercel", category: "Tools & Cloud", level: 75 },
    { name: "VS Code", category: "Tools & Cloud", level: 85 },
    { name: "Excel", category: "Tools & Cloud", level: 70 },
    // Core Strengths
    { name: "Debugging", category: "Core Strengths", level: 85 },
    { name: "Problem Solving", category: "Core Strengths", level: 85 },
    { name: "Communication", category: "Core Strengths", level: 85 },
    { name: "Teamwork", category: "Core Strengths", level: 85 },
    { name: "Continuous Learning", category: "Core Strengths", level: 90 },
  ]);

  console.log("Creating projects...");
  await Project.insertMany([
    {
      title: "FloraShield – AI Plant Disease Detection & E-Commerce Platform",
      description:
        "Built a CNN-powered plant disease detection and e-commerce platform with modular REST APIs linking the frontend, database, and an independent AI inference engine, along with an online shop and FloraBot multilingual AI chatbot.",
      image: "",
      technologies: ["CNN", "Deep Learning", "REST APIs", "AI Inference"],
      features: [
        "CNN model classifying uploaded plant leaf images with confidence-scored diagnosis and crop-care guidance (98.7% accuracy across nine plant types)",
        "Modular client-server architecture with REST APIs linking frontend, database, and an independent AI inference engine",
        "Implemented authentication, image upload, admin interface, and shop (categories, search, cart, checkout)",
        "FloraBot multilingual AI chatbot for disease, care, and product queries",
      ],
      categoryLabel: "AI / ML · Full-Stack",
      githubUrl: "",
      liveUrl: "https://portfolio-delta-drab-er2ghhk8.vercel.app",
      featured: true,
    },
    {
      title: "TazajMart – Full-Stack E-Commerce Web Application",
      description:
        "Developed a full-stack e-commerce web application with REST APIs on MongoDB supporting category filtering, cart, checkout, order tracking by Order ID, JWT role-based authentication (Admin/User), and an admin dashboard.",
      image: "",
      technologies: ["Node.js", "Express", "MongoDB", "JavaScript"],
      features: [
        "REST APIs for authentication, products, and orders on MongoDB",
        "Category filtering, cart, checkout, and order tracking by Order ID",
        "JWT authentication middleware with role-based access (Admin/User) and admin dashboard for product CRUD and order status management",
      ],
      categoryLabel: "Full-Stack · E-Commerce",
      githubUrl: "",
      liveUrl: "",
      featured: true,
    },
    {
      title: "Serverless Employee Management System",
      description:
        "Built a serverless employee management application using AWS Lambda for backend logic, API Gateway for APIs, and DynamoDB for data, with cloud setup scripted in PowerShell.",
      image: "",
      technologies: ["AWS Lambda", "API Gateway", "DynamoDB", "PowerShell"],
      features: [
        "Serverless backend logic built with AWS Lambda",
        "API Gateway endpoints backed by DynamoDB data storage",
        "Cloud setup scripted in PowerShell",
      ],
      categoryLabel: "Serverless · AWS",
      githubUrl: "",
      liveUrl: "",
      featured: true,
    },
    {
      title: "AI-Based Personalized Trip Planner",
      description:
        "Developed an AI application that generates personalized travel plans (destinations, itineraries, activities) from user budget, location, and interests.",
      image: "",
      technologies: ["AI Application", "Python", "Machine Learning"],
      features: [
        "Generates personalized travel plans from user budget, location, and interests",
        "Recommends destinations, itineraries, and activities",
      ],
      categoryLabel: "AI Application",
      githubUrl: "",
      liveUrl: "",
      featured: false,
    },
  ]);

  console.log("Creating education...");
  await Education.insertMany([
    {
      degree: "B.E. in Computer Science and Engineering",
      institution: "R.L Jalappa Institute of Technology",
      startYear: "",
      endYear: "2027",
      description:
        "Pursuing a Bachelor of Engineering in Computer Science and Engineering with a focus on Java, object-oriented programming, AI/ML, cloud computing, and full-stack web development.",
      grade: "CGPA: 8.97",
    },
    {
      degree: "Science (PCMCs)",
      institution: "Vidya Amruth PU College",
      startYear: "",
      endYear: "2023",
      description:
        "Completed Pre-University education in Physics, Chemistry, Mathematics, and Computer Science.",
      grade: "Percentage: 90.66%",
    },
    {
      degree: "Karnataka State Board (KSEEB)",
      institution: "Karnataka Public School",
      startYear: "",
      endYear: "2021",
      description: "Completed secondary schooling under Karnataka State Board (KSEEB).",
      grade: "Percentage: 91.52%",
    },
  ]);

  console.log("Creating experience...");
  await Experience.insertMany([
    {
      jobTitle: "Cloud Computing Intern",
      company: "Cloud Computing Internship",
      startDate: "",
      endDate: "",
      description:
        "Gained practical knowledge of cloud concepts, deployment and storage; worked with Amazon S3, EC2, Lambda, API Gateway, DynamoDB and IAM to deploy and manage cloud-based applications.",
      technologies: ["Amazon S3", "EC2", "AWS Lambda", "API Gateway", "DynamoDB", "IAM"],
    },
  ]);

  console.log("Creating certifications...");
  await Certification.insertMany([
    {
      name: "NPTEL Elite Certification – Introduction to Machine Learning",
      issuer: "IIT Madras",
      date: "Jan–Apr 2026",
      credentialId: "12-week course · 63% consolidated score",
      url: "",
      image: "",
    },
    {
      name: "NPTEL Silver Certification – Cloud computing",
      issuer: "IIT Madras",
      date: "Jun–Dec 2026",
      credentialId: "12-week course · 76% consolidated score",
      url: "",
      image: "",
    },
    {
      name: "Google Associate Cloud Engineer",
      issuer: "Google",
      date: "",
      credentialId: "Certification",
      url: "",
      image: "",
    },
    {
      name: "Microsoft Azure Fundamentals",
      issuer: "Microsoft",
      date: "",
      credentialId: "Certification",
      url: "",
      image: "",
    },
  ]);

  console.log("Seed complete!");
  console.log("-----------------------------------------");
  console.log(`Admin login email:    ${process.env.ADMIN_EMAIL || "admin@example.com"}`);
  console.log(`Admin login password: ${process.env.ADMIN_PASSWORD || "ChangeMe123!"}`);
  console.log("-----------------------------------------");
};

module.exports = { seedData };

if (require.main === module) {
  seedData(true)
    .then(async () => {
      await mongoose.connection.close();
      process.exit(0);
    })
    .catch((err) => {
      console.error("Seeding failed:", err);
      process.exit(1);
    });
}
