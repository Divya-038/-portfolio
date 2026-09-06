import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Download,
  ArrowRight,
  Award,
  ExternalLink,
  Mail,
  Trophy,
  Globe,
  MapPin,
  Phone,
  Sparkles,
  Send,
} from "lucide-react";
import toast from "react-hot-toast";
import api from "../services/api";
import ProjectCard from "../components/ProjectCard";
import SkillCard from "../components/SkillCard";
import TimelineItem from "../components/TimelineItem";
import { CardSkeleton, EmptyState } from "../components/Loader";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
  }),
};

// ── Default Authentic Data for Divya A (Ensures 100% Vercel / Offline Uptime) ────
const DEFAULT_PROFILE = {
  name: "Divya A",
  role: "Software Engineer",
  tagline:
    "Computer Science Engineering student passionate about Software Engineering, Cloud Computing, Python, and building practical technology solutions.",
  about: `I am a Computer Science Engineering student with a strong foundation in Python, software development, cloud technologies, databases, and problem-solving.

I am deeply interested in Software Engineering and Cloud Computing, with hands-on experience building practical projects and learning modern technologies.

I am seeking an internship to apply my technical skills, gain industry experience, and contribute to real-world software solutions.`,
  profileImage: "/profile.png",
  resumeUrl: "/resume.pdf",
  email: "divya.a.0213@gmail.com",
  phone: "+91-7483090696",
  github: "https://github.com/Divya-038",
  linkedin: "https://www.linkedin.com/in/divya-a-4b00aa2a7",
  location: "Kambalahalli, Gudibanda(T), Chikkaballapur(D), Karnataka - 561209",
  stats: [
    { label: "CGPA", value: "8.97" },
    { label: "Certifications", value: "3" },
    { label: "Projects", value: "1+" },
    { label: "Hackathons", value: "1" },
  ],
};

const DEFAULT_PROJECTS = [
  {
    _id: "trip-planner",
    title: "AI-Based Personalized Trip Planner",
    description:
      "Developed an AI-based application that generates personalized travel plans based on user preferences such as budget, location, and interests. The system uses intelligent algorithms to recommend destinations, itineraries, and activities for an optimized travel experience.",
    technologies: ["Python", "Machine Learning", "AI", "Algorithms"],
    features: [
      "Personalized travel plans based on user budget, location, and interests",
      "Intelligent recommendation algorithms for destinations & itineraries",
      "Optimized activity scheduling for a smooth travel experience",
    ],
    githubUrl: "",
    liveUrl: "",
    featured: true,
  },
];

const DEFAULT_SKILLS = [
  // Programming
  { _id: "sk-1", name: "C", category: "Programming" },
  { _id: "sk-2", name: "Java", category: "Programming" },
  { _id: "sk-3", name: "Python", category: "Programming" },
  // Web Technologies
  { _id: "sk-4", name: "HTML", category: "Web Technologies" },
  { _id: "sk-5", name: "CSS", category: "Web Technologies" },
  { _id: "sk-6", name: "JavaScript", category: "Web Technologies" },
  // Databases
  { _id: "sk-7", name: "SQL", category: "Databases" },
  { _id: "sk-8", name: "NoSQL", category: "Databases" },
  // Tools
  { _id: "sk-9", name: "Excel", category: "Tools" },
  { _id: "sk-10", name: "Git", category: "Tools" },
  { _id: "sk-11", name: "VS Code", category: "Tools" },
  { _id: "sk-12", name: "AWS", category: "Tools" },
  // Interests
  { _id: "sk-13", name: "Cloud Computing", category: "Interests" },
  { _id: "sk-14", name: "Software Engineering", category: "Interests" },
  { _id: "sk-15", name: "Machine Learning", category: "Interests" },
  { _id: "sk-16", name: "Software Development", category: "Interests" },
];

const DEFAULT_EDUCATION = [
  {
    _id: "edu-1",
    degree: "B.E in Computer Science and Engineering",
    institution: "R.L Jalappa Institute of Technology",
    startYear: "2022",
    endYear: "2026",
    description:
      "Pursuing a Bachelor of Engineering in Computer Science with a strong focus on software engineering, cloud technologies, databases, and algorithms.",
    grade: "CGPA: 8.97",
  },
  {
    _id: "edu-2",
    degree: "Science in PCMB",
    institution: "Vidya Amruth PU College",
    startYear: "2020",
    endYear: "2022",
    description: "Completed Pre-University education with Physics, Chemistry, Mathematics, and Biology.",
    grade: "Percentage: 90.66%",
  },
  {
    _id: "edu-3",
    degree: "Secondary Education (KSEEB)",
    institution: "Karnataka Public School",
    startYear: "2019",
    endYear: "2020",
    description: "Completed secondary schooling under Karnataka State Board's (KSEEB).",
    grade: "Percentage: 91.52%",
  },
];

const DEFAULT_CERTIFICATIONS = [
  {
    _id: "cert-1",
    name: "Introduction to Machine Learning",
    issuer: "NPTEL Elite Certification — IIT Madras",
    date: "January–April 2026",
    badge: "Elite",
    extra: "12-week course · 63% consolidated score",
    url: "",
  },
  {
    _id: "cert-2",
    name: "Google Associate Cloud Engineer",
    issuer: "Google",
    date: "",
    badge: "Google Cloud",
    extra: "Cloud infrastructure, deployments, and security fundamentals",
    url: "",
  },
  {
    _id: "cert-3",
    name: "Microsoft Azure Fundamentals",
    issuer: "Microsoft",
    date: "",
    badge: "Microsoft",
    extra: "Core Azure services, cloud concepts, security, and governance",
    url: "",
  },
];

const ACHIEVEMENTS = [
  {
    id: "hackathon",
    icon: "🏆",
    title: 'Hackathon Participant: "career roadmap"',
    subtitle: "Internal Hackathon",
    description:
      'Participated in the "career roadmap" hackathon, collaborating on practical solutions and applying modern software development practices.',
  },
  {
    id: "gfg",
    icon: "🌟",
    title: "GeeksforGeeks Campus Mantri",
    subtitle: "GeeksforGeeks Campus Ambassador",
    description:
      "Represented GeeksforGeeks on campus by promoting technical learning initiatives, organizing coding events, and increasing student engagement with the platform.",
  },
];

const LANGUAGES = [
  { name: "English", flag: "🇬🇧", level: "Professional Working Proficiency" },
  { name: "Kannada", flag: "🇮🇳", level: "Native / Bilingual" },
  { name: "Telugu", flag: "🇮🇳", level: "Conversational" },
];

const skillCategoryOrder = ["Programming", "Web Technologies", "Databases", "Tools", "Interests"];
// ──────────────────────────────────────────────────────────────────────────

const Home = () => {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [skills, setSkills] = useState(DEFAULT_SKILLS);
  const [education, setEducation] = useState(DEFAULT_EDUCATION);
  const [certifications, setCertifications] = useState(DEFAULT_CERTIFICATIONS);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadAll = async () => {
      try {
        const [p, proj, sk, edu, cert] = await Promise.all([
          api.get("/profile").catch(() => null),
          api.get("/projects").catch(() => null),
          api.get("/skills").catch(() => null),
          api.get("/education").catch(() => null),
          api.get("/certifications").catch(() => null),
        ]);

        if (p?.data?.data) setProfile(p.data.data);
        if (proj?.data?.data && proj.data.data.length > 0) setProjects(proj.data.data);
        if (sk?.data?.data && sk.data.data.length > 0) setSkills(sk.data.data);
        if (edu?.data?.data && edu.data.data.length > 0) setEducation(edu.data.data);
        if (cert?.data?.data && cert.data.data.length > 0) setCertifications(cert.data.data);
      } catch (err) {
        // Keeps DEFAULT state seamlessly
        console.warn("Using offline portfolio state:", err.message);
      }
    };
    loadAll();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error("Please fill in all fields");
      return;
    }
    setSubmitting(true);
    try {
      await api.post("/messages", form);
      toast.success("Message sent successfully!");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      // Graceful fallback for production deployment without database/backend
      const mailtoUrl = `mailto:${profile?.email || "divya.a.0213@gmail.com"}?subject=${encodeURIComponent(
        form.subject
      )}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`;
      window.open(mailtoUrl, "_blank");
      toast.success("Message prepared! Opening your mail client...");
      setForm({ name: "", email: "", subject: "", message: "" });
    } finally {
      setSubmitting(false);
    }
  };

  const groupedSkills = skillCategoryOrder
    .map((cat) => ({
      category: cat,
      items: skills.filter(
        (s) =>
          s.category === cat ||
          (cat === "Web Technologies" && s.category === "Frontend") ||
          (cat === "Databases" && s.category === "Database") ||
          (cat === "Tools" && s.category === "Cloud")
      ),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="space-y-24 sm:space-y-32">
      {/* ============ 1. HOME / HERO ============ */}
      <section
        id="home"
        className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/70 via-white to-white dark:from-slate-900/40 dark:via-slate-950 dark:to-slate-950" />
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-brand-300/25 dark:bg-brand-800/15 rounded-full blur-3xl -z-10" />
        <div className="absolute -bottom-16 -left-16 w-72 h-72 bg-indigo-200/25 dark:bg-indigo-950/20 rounded-full blur-3xl -z-10" />

        <div className="section grid md:grid-cols-[1.2fr,0.8fr] gap-12 items-center py-0">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/50 border border-brand-200/60 dark:border-brand-800/60 text-brand-700 dark:text-brand-300 text-xs font-semibold mb-6">
              <Sparkles size={14} className="text-brand-500" />
              <span>Available for Software Engineering Internships</span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight mb-3">
              Hi, I'm <span className="text-brand-600 dark:text-brand-400">{profile?.name || "Divya A"}</span>
            </h1>

            <h2 className="text-2xl sm:text-3xl font-bold text-slate-700 dark:text-slate-200 mb-5">
              {profile?.role || "Software Engineer"}
            </h2>

            <p className="text-slate-600 dark:text-slate-400 max-w-xl mb-8 leading-relaxed text-base sm:text-lg">
              {profile?.tagline ||
                "Computer Science Engineering student passionate about Software Engineering, Cloud Computing, Python, and building practical technology solutions."}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <a href="#projects" className="btn-primary flex items-center gap-2 shadow-lg shadow-brand-600/20">
                <span>View Projects</span>
                <ArrowRight size={16} />
              </a>

              <a href="#contact" className="btn-secondary">
                Contact Me
              </a>

              <a
                href="/resume.pdf"
                download="Divya_A_Resume.pdf"
                className="btn-secondary flex items-center gap-2"
                aria-label="Download Resume PDF"
              >
                <Download size={16} />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Connect:</span>
              <a
                href={profile?.github || "https://github.com/Divya-038"}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:scale-105 transition-all"
              >
                <Github size={18} />
              </a>
              <a
                href={profile?.linkedin || "https://www.linkedin.com/in/divya-a-4b00aa2a7"}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:scale-105 transition-all"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${profile?.email || "divya.a.0213@gmail.com"}`}
                aria-label="Send Email"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:scale-105 transition-all"
              >
                <Mail size={18} />
              </a>
            </div>
          </motion.div>

          {/* Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="justify-self-center"
          >
            <div className="relative group">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-brand-500 via-indigo-500 to-purple-500 rounded-full blur-md opacity-70 group-hover:opacity-100 transition duration-500"></div>
              <div className="relative w-60 h-60 sm:w-76 sm:h-76 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 p-1.5 shadow-2xl shadow-brand-600/30">
                <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 overflow-hidden flex items-center justify-center">
                  <img
                    src={profile?.profileImage || "/profile.png"}
                    alt={profile?.name || "Divya A"}
                    className="w-full h-full object-cover rounded-full"
                    onError={(e) => {
                      e.currentTarget.src = "/profile.png";
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ 2. ABOUT ============ */}
      <section id="about" className="section scroll-mt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Get to know a bit more about my background and aspirations.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line text-base sm:text-lg"
          >
            {profile?.about || DEFAULT_PROFILE.about}
          </motion.p>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="grid grid-cols-2 gap-4"
          >
            {(profile?.stats || DEFAULT_PROFILE.stats).map((stat) => (
              <div key={stat.label} className="card p-5 text-center">
                <span className="font-display font-bold text-3xl text-brand-600 dark:text-brand-400 block mb-1">
                  {stat.value}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ 3. TECHNICAL SKILLS ============ */}
      <section id="skills" className="section scroll-mt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2 className="section-title">Technical Skills & Interests</h2>
          <p className="section-subtitle">Core technologies, developer tools, and specialized focus areas.</p>
        </motion.div>

        <div className="space-y-10">
          {groupedSkills.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              custom={groupIdx}
            >
              <div className="flex items-center gap-3 mb-4">
                <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-200">
                  {group.category}
                </h3>
                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {group.items.map((skill) => (
                  <SkillCard key={skill._id || skill.name} skill={skill} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ 4. PROJECTS ============ */}
      <section id="projects" className="section scroll-mt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Practical applications and software engineering solutions.</p>
        </motion.div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
          {projects.map((project) => (
            <ProjectCard key={project._id || project.title} project={project} />
          ))}
        </div>
      </section>

      {/* ============ 5. EDUCATION ============ */}
      <section id="education" className="section scroll-mt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">Academic milestones and educational background.</p>
        </motion.div>

        <div className="max-w-3xl">
          {education.map((item, index) => (
            <TimelineItem
              key={item._id || item.degree}
              title={item.degree}
              subtitle={item.institution}
              period={`${item.startYear} – ${item.endYear || "Present"}`}
              description={item.description}
              grade={item.grade}
              isLast={index === education.length - 1}
            />
          ))}
        </div>
      </section>

      {/* ============ 6. CERTIFICATIONS ============ */}
      <section id="certifications" className="section scroll-mt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">Professional credentials and specialized technical training.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert._id || cert.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <div className="card p-6 flex flex-col h-full border border-slate-200/80 dark:border-slate-800 hover:border-brand-500/50 transition-all shadow-sm hover:shadow-lg">
                <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-4">
                  <Award size={24} />
                </div>
                <h3 className="font-display font-bold text-base leading-snug mb-1 text-slate-900 dark:text-white">
                  {cert.name}
                </h3>
                <p className="text-sm text-brand-600 dark:text-brand-400 font-semibold mb-2">
                  {cert.issuer}
                </p>
                {cert.date && (
                  <p className="text-xs text-slate-400 mb-2 font-medium">{cert.date}</p>
                )}
                {cert.extra && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-auto pt-2 border-t border-slate-100 dark:border-slate-800/80">
                    {cert.extra}
                  </p>
                )}
                {cert.badge && (
                  <div className="mt-3">
                    <span className="badge font-semibold">{cert.badge}</span>
                  </div>
                )}
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-brand-600 hover:text-brand-700 font-semibold inline-flex items-center gap-1 mt-3"
                  >
                    View Credential <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ 7. ACHIEVEMENTS & ACTIVITIES ============ */}
      <section id="achievements" className="section scroll-mt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2 className="section-title">Achievements & Activities</h2>
          <p className="section-subtitle">Milestones, hackathon participations, and campus leadership.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((item, i) => (
            <motion.div
              key={item.id}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <div className="card p-6 h-full border border-slate-200/80 dark:border-slate-800 hover:border-brand-500/50 transition-all shadow-sm">
                <span className="text-3xl mb-3 block">{item.icon}</span>
                <h3 className="font-display font-bold text-lg mb-1">{item.title}</h3>
                <p className="text-xs font-semibold text-brand-600 dark:text-brand-400 mb-3 uppercase tracking-wider">
                  {item.subtitle}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ 8. LANGUAGES ============ */}
      <section id="languages" className="section scroll-mt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2 className="section-title">Languages</h2>
          <p className="section-subtitle">Languages I speak and communicate in.</p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-5">
          {LANGUAGES.map((lang, i) => (
            <motion.div
              key={lang.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <div className="card p-5 flex items-center gap-4">
                <span className="text-3xl">{lang.flag}</span>
                <div>
                  <h3 className="font-display font-bold text-base">{lang.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{lang.level}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ 9. CONTACT ============ */}
      <section id="contact" className="section scroll-mt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have an internship opportunity or want to connect? Send a message or reach out directly!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr,1.3fr] gap-10 items-start">
          {/* Contact Details */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="flex flex-col gap-4"
          >
            {/* Email */}
            <div className="card p-4 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-950/50 flex items-center justify-center shrink-0">
                <Mail size={18} className="text-brand-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Email</p>
                <a
                  href={`mailto:${profile?.email || "divya.a.0213@gmail.com"}`}
                  className="text-sm font-semibold hover:text-brand-600 transition-colors truncate block"
                >
                  {profile?.email || "divya.a.0213@gmail.com"}
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="card p-4 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-950/50 flex items-center justify-center shrink-0">
                <Phone size={18} className="text-brand-600" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Phone</p>
                <a
                  href="tel:+917483090696"
                  className="text-sm font-semibold hover:text-brand-600 transition-colors"
                >
                  +91-7483090696
                </a>
              </div>
            </div>

            {/* GitHub */}
            <div className="card p-4 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-950/50 flex items-center justify-center shrink-0">
                <Github size={18} className="text-brand-600" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">GitHub</p>
                <a
                  href={profile?.github || "https://github.com/Divya-038"}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold hover:text-brand-600 transition-colors"
                >
                  github.com/Divya-038
                </a>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="card p-4 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-950/50 flex items-center justify-center shrink-0">
                <Linkedin size={18} className="text-brand-600" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">LinkedIn</p>
                <a
                  href={profile?.linkedin || "https://www.linkedin.com/in/divya-a-4b00aa2a7"}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold hover:text-brand-600 transition-colors"
                >
                  linkedin.com/in/divya-a-4b00aa2a7
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="card p-4 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-950/50 flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-brand-600" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Location</p>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {profile?.location || "Kambalahalli, Gudibanda(T), Chikkaballapur(D), Karnataka - 561209"}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="card p-6 sm:p-8 space-y-4 shadow-sm"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  required
                  placeholder="John Doe"
                  className="input-field"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  id="contact-email"
                  required
                  placeholder="john@example.com"
                  className="input-field"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Subject
              </label>
              <input
                type="text"
                id="contact-subject"
                required
                placeholder="Internship Inquiry / Collaboration"
                className="input-field"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                placeholder="Write your message here..."
                rows={5}
                className="input-field"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <button
              type="submit"
              id="contact-submit"
              disabled={submitting}
              className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2"
            >
              <Send size={16} />
              <span>{submitting ? "Sending..." : "Send Message"}</span>
            </button>
          </motion.form>
        </div>
      </section>
    </div>
  );
};

export default Home;
