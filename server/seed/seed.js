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
    role: "Software Engineer",
    tagline:
      "Computer Science Engineering student passionate about Software Engineering, Cloud Computing, Python, and building practical technology solutions.",
    about:
      "I am a Computer Science Engineering student with a strong foundation in Python, software development, cloud technologies, databases, and problem-solving.\n\nI am deeply interested in Software Engineering and Cloud Computing, with hands-on experience building practical projects and learning modern technologies.\n\nI am seeking an internship opportunity to apply my technical skills, gain industry experience, and contribute to real-world software solutions.",
    profileImage: "/profile.png",
    resumeUrl: "/resume.pdf",
    email: "divya.a.0213@gmail.com",
    github: "https://github.com/Divya-038",
    linkedin: "https://www.linkedin.com/in/divya-a-4b00aa2a7",
    location: "Kambalahalli, Gudibanda(T), Chikkaballapur(D), Karnataka - 561209",
    stats: [
      { label: "CGPA", value: "8.97" },
      { label: "Certifications", value: "3" },
      { label: "Projects", value: "1+" },
      { label: "Hackathons", value: "1" },
    ],
  });

  console.log("Creating skills...");
  await Skill.insertMany([
    // Programming
    { name: "Python", category: "Programming", level: 70 },
    { name: "Java", category: "Programming", level: 60 },
    { name: "C", category: "Programming", level: 65 },
    // Frontend
    { name: "HTML", category: "Frontend", level: 75 },
    { name: "CSS", category: "Frontend", level: 70 },
    { name: "JavaScript", category: "Frontend", level: 65 },
    // Database
    { name: "SQL", category: "Database", level: 65 },
    { name: "NoSQL", category: "Database", level: 60 },
    // Cloud / Tools
    { name: "AWS", category: "Cloud", level: 55 },
    { name: "Git", category: "Cloud", level: 70 },
    { name: "VS Code", category: "Cloud", level: 80 },
    { name: "Excel", category: "Cloud", level: 65 },
  ]);

  console.log("Creating projects...");
  await Project.insertMany([
    {
      title: "AI-Based Personalized Trip Planner",
      description:
        "Developed an AI-based application that generates personalized travel plans based on user preferences such as budget, location, and interests. The system uses intelligent algorithms to recommend destinations, itineraries, and activities for an optimized travel experience.",
      image: "",
      technologies: ["Python", "Machine Learning", "AI", "Algorithms"],
      githubUrl: "",
      liveUrl: "",
      featured: true,
    },
  ]);

  console.log("Creating education...");
  await Education.insertMany([
    {
      degree: "B.E in Computer Science and Engineering",
      institution: "R.L Jalappa Institute of Technology",
      startYear: "2022",
      endYear: "2026",
      description:
        "Pursuing a Bachelor of Engineering in Computer Science with a strong focus on software development, cloud computing, databases, and problem-solving.",
      grade: "8.97 CGPA",
    },
    {
      degree: "Science (PCMB)",
      institution: "Vidya Amruth PU College",
      startYear: "2020",
      endYear: "2022",
      description: "Completed Pre-University education in Physics, Chemistry, Mathematics, and Biology.",
      grade: "90.66%",
    },
    {
      degree: "Secondary Education (KSEEB)",
      institution: "Karnataka Public School",
      startYear: "2019",
      endYear: "2020",
      description: "Completed secondary schooling under Karnataka State Board (KSEEB).",
      grade: "91.52%",
    },
  ]);

  console.log("No work experience to seed (student profile).");

  console.log("Creating certifications...");
  await Certification.insertMany([
    {
      name: "Introduction to Machine Learning",
      issuer: "NPTEL — IIT Madras",
      date: "January–April 2026",
      credentialId: "",
      url: "",
      image: "",
    },
    {
      name: "Google Associate Cloud Engineer",
      issuer: "Google",
      date: "",
      credentialId: "",
      url: "",
      image: "",
    },
    {
      name: "Microsoft Azure Fundamentals",
      issuer: "Microsoft",
      date: "",
      credentialId: "",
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
