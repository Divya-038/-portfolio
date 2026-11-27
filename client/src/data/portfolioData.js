export const DEFAULT_PROFILE = {
  name: "Divya A",
  role: "Aspiring Software Java Engineer",
  tagline:
    "Motivated Computer Science Engineering student skilled in Java, Python, SQL, full-stack web development, AI/ML, and cloud computing.",
  about: `Motivated Computer Science Engineering student aspiring to be a Software Java Engineer, with a strong foundation in Java, object-oriented programming, and problem-solving.

Skilled in Java, Python, SQL, HTML, CSS, and JavaScript, with hands-on experience in AI/ML, cloud computing, and full-stack web development, and in using AI tools such as Claude to build faster.

Eager to contribute to real-world Java software development projects.`,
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
};

export const DEFAULT_EXPERIENCE = [
  {
    _id: "exp-1",
    jobTitle: "Cloud Computing Intern",
    company: "Cloud Computing Internship",
    startDate: "",
    endDate: "",
    description:
      "Gained practical knowledge of cloud concepts, deployment and storage; worked with Amazon S3, EC2, Lambda, API Gateway, DynamoDB and IAM to deploy and manage cloud-based applications.",
    technologies: ["Amazon S3", "EC2", "AWS Lambda", "API Gateway", "DynamoDB", "IAM"],
  },
];

export const DEFAULT_PROJECTS = [
  {
    _id: "florashield",
    title: "FloraShield – AI Plant Disease Detection & E-Commerce Platform",
    description:
      "Built a working CNN-based AI plant disease detection feature with modular REST APIs linking the frontend, database, and an independent AI inference engine, alongside an online shop and FloraBot multilingual AI chatbot.",
    technologies: ["CNN", "Deep Learning", "REST APIs", "AI Inference"],
    features: [
      "CNN model classifying uploaded plant leaf images with confidence-scored diagnosis and crop-care guidance (98.7% accuracy across nine plant types)",
      "Modular client-server architecture with REST APIs linking frontend, database, and independent AI inference engine",
      "Authentication, image upload, admin interface, and shop (categories, search, cart, checkout)",
      "FloraBot multilingual AI chatbot for disease, care, and product queries",
    ],
    categoryLabel: "AI / ML · Full-Stack",
    githubUrl: "",
    liveUrl: "https://portfolio-delta-drab-er2ghhk8.vercel.app",
    featured: true,
  },
  {
    _id: "tazajmart",
    title: "TazajMart – Full-Stack E-Commerce Web Application",
    description:
      "Developed a full-stack e-commerce web application with REST APIs on MongoDB supporting category filtering, cart, checkout, order tracking by Order ID, JWT role-based authentication (Admin/User), and an admin dashboard.",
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
    _id: "serverless-emp",
    title: "Serverless Employee Management System",
    description:
      "Built a serverless employee management app using AWS Lambda for backend logic, API Gateway for APIs, and DynamoDB for data, with cloud setup scripted in PowerShell.",
    technologies: ["AWS Lambda", "API Gateway", "DynamoDB", "PowerShell"],
    features: [
      "Serverless backend logic powered by AWS Lambda",
      "API Gateway REST endpoints backed by DynamoDB data storage",
      "Cloud infrastructure setup scripted in PowerShell",
    ],
    categoryLabel: "Serverless · AWS",
    githubUrl: "",
    liveUrl: "",
    featured: true,
  },
  {
    _id: "trip-planner",
    title: "AI-Based Personalized Trip Planner",
    description:
      "Developed an AI application that generates personalized travel plans (destinations, itineraries, activities) from user budget, location, and interests.",
    technologies: ["AI Application", "Python", "Machine Learning"],
    features: [
      "Generates personalized travel plans from user budget, location, and interests",
      "Recommends tailored destinations, itineraries, and activities",
    ],
    categoryLabel: "AI Application",
    githubUrl: "",
    liveUrl: "",
    featured: false,
  },
];

export const DEFAULT_SKILLS = [
  // Languages
  { _id: "sk-1", name: "Java (Core Java, OOP)", category: "Languages" },
  { _id: "sk-2", name: "Python", category: "Languages" },
  { _id: "sk-3", name: "C", category: "Languages" },
  { _id: "sk-4", name: "SQL", category: "Languages" },
  // AI Tools
  { _id: "sk-12", name: "Claude", category: "AI Tools" },
  { _id: "sk-13", name: "ChatGPT", category: "AI Tools" },
  { _id: "sk-14", name: "GitHub Copilot", category: "AI Tools" },
  { _id: "sk-15", name: "Google Gemini", category: "AI Tools" },
  // Frontend
  { _id: "sk-16", name: "HTML", category: "Frontend" },
  { _id: "sk-17", name: "CSS", category: "Frontend" },
  { _id: "sk-18", name: "JavaScript", category: "Frontend" },
  // Backend
  { _id: "sk-19", name: "Node.js", category: "Backend" },
  { _id: "sk-20", name: "Express.js", category: "Backend" },
  { _id: "sk-21", name: "RESTful APIs", category: "Backend" },
  // Databases
  { _id: "sk-22", name: "MongoDB", category: "Databases" },
  { _id: "sk-23", name: "DynamoDB", category: "Databases" },
  { _id: "sk-24", name: "SQL", category: "Databases" },
  { _id: "sk-25", name: "NoSQL", category: "Databases" },
  // Tools & Cloud
  { _id: "sk-26", name: "Git", category: "Tools & Cloud" },
  { _id: "sk-27", name: "GitHub", category: "Tools & Cloud" },
  { _id: "sk-28", name: "AWS (Lambda, API Gateway, DynamoDB)", category: "Tools & Cloud" },
  { _id: "sk-29", name: "Vercel", category: "Tools & Cloud" },
  { _id: "sk-30", name: "VS Code", category: "Tools & Cloud" },
  { _id: "sk-31", name: "Excel", category: "Tools & Cloud" },
  // Core Strengths
  { _id: "sk-32", name: "Debugging", category: "Core Strengths" },
  { _id: "sk-33", name: "Problem Solving", category: "Core Strengths" },
  { _id: "sk-34", name: "Communication", category: "Core Strengths" },
  { _id: "sk-35", name: "Teamwork", category: "Core Strengths" },
  { _id: "sk-36", name: "Continuous Learning", category: "Core Strengths" },
];

export const SKILL_CATEGORY_ORDER = [
  "Languages",
  "AI Tools",
  "Frontend",
  "Backend",
  "Databases",
  "Tools & Cloud",
  "Core Strengths",
];

export const LEGACY_SKILL_CATEGORY_MAP = {
  Programming: "Languages",
  "Web Technologies": "Frontend",
  Database: "Databases",
  Cloud: "Tools & Cloud",
  Tools: "Tools & Cloud",
  Interests: "Core Strengths",
  Other: "Core Strengths",
};

export const DEFAULT_EDUCATION = [
  {
    _id: "edu-1",
    degree: "B.E. in Computer Science and Engineering",
    institution: "R.L Jalappa Institute of Technology",
    startYear: "",
    endYear: "2027",
    description:
      "Pursuing a Bachelor of Engineering in Computer Science and Engineering with a focus on Java, object-oriented programming, AI/ML, cloud computing, and full-stack web development.",
    grade: "CGPA: 8.97",
  },
  {
    _id: "edu-2",
    degree: "Science (PCMCs)",
    institution: "Vidya Amruth PU College",
    startYear: "",
    endYear: "2023",
    description:
      "Completed Pre-University education in Physics, Chemistry, Mathematics, and Computer Science.",
    grade: "Percentage: 90.66%",
  },
  {
    _id: "edu-3",
    degree: "Karnataka State Board (KSEEB)",
    institution: "Karnataka Public School",
    startYear: "",
    endYear: "2021",
    description: "Completed secondary schooling under Karnataka State Board (KSEEB).",
    grade: "Percentage: 91.52%",
  },
];

export const DEFAULT_CERTIFICATIONS = [
  {
    _id: "cert-1",
    name: "Introduction to Machine Learning",
    issuer: "NPTEL Elite Certification — IIT Madras",
    date: "Jan–Apr 2026",
    badge: "Elite",
    extra: "12-week course · 63% consolidated score",
    url: "",
  },
  {
    _id: "cert-2",
    name: "Cloud Computing",
    issuer: "NPTEL Silver Certification — IIT Madras",
    date: "Jun–Dec 2026",
    badge: "Silver",
    extra: "12-week course · 76% consolidated score",
    url: "",
  },
  {
    _id: "cert-3",
    name: "Google Associate Cloud Engineer",
    issuer: "Google",
    date: "",
    badge: "Certification",
    extra: "Cloud infrastructure, deployments, and operations",
    url: "",
  },
  {
    _id: "cert-4",
    name: "Microsoft Azure Fundamentals",
    issuer: "Microsoft",
    date: "",
    badge: "Certification",
    extra: "Core Azure services, cloud concepts, security, and governance",
    url: "",
  },
];

export const ACHIEVEMENTS = [
  {
    id: "gfg",
    icon: "🌟",
    title: "GeeksforGeeks Campus Mantri",
    subtitle: "Campus Leadership",
    description:
      "Promoted technical learning, organized coding events, and boosted student engagement across campus.",
  },
];

export const LANGUAGES = [
  { name: "English", flag: "🇬🇧", level: "Professional Working Proficiency" },
  { name: "Kannada", flag: "🇮🇳", level: "Native / Bilingual" },
  { name: "Telugu", flag: "🇮🇳", level: "Conversational" },
];
