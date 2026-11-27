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

import {
  DEFAULT_PROFILE,
  DEFAULT_EXPERIENCE,
  DEFAULT_PROJECTS,
  DEFAULT_SKILLS,
  DEFAULT_EDUCATION,
  DEFAULT_CERTIFICATIONS,
  ACHIEVEMENTS,
  LANGUAGES,
  SKILL_CATEGORY_ORDER,
  LEGACY_SKILL_CATEGORY_MAP,
} from "../data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
  }),
};

const Home = () => {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [experience, setExperience] = useState(DEFAULT_EXPERIENCE);
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [skills, setSkills] = useState(DEFAULT_SKILLS);
  const [education, setEducation] = useState(DEFAULT_EDUCATION);
  const [certifications, setCertifications] = useState(DEFAULT_CERTIFICATIONS);

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadAll = async () => {
      try {
        const [p, exp, proj, sk, edu, cert] = await Promise.all([
          api.get("/profile").catch(() => null),
          api.get("/experience").catch(() => null),
          api.get("/projects").catch(() => null),
          api.get("/skills").catch(() => null),
          api.get("/education").catch(() => null),
          api.get("/certifications").catch(() => null),
        ]);

        if (p?.data?.data) setProfile(p.data.data);
        if (exp?.data?.data && exp.data.data.length > 0) setExperience(exp.data.data);
        if (proj?.data?.data && proj.data.data.length > 0) setProjects(proj.data.data);
        if (sk?.data?.data && sk.data.data.length > 0) setSkills(sk.data.data);
        if (edu?.data?.data && edu.data.data.length > 0) setEducation(edu.data.data);
        if (cert?.data?.data && cert.data.data.length > 0) setCertifications(cert.data.data);
      } catch (err) {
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

  const groupedSkills = SKILL_CATEGORY_ORDER.map((cat) => ({
    category: cat,
    items: skills.filter((s) => (LEGACY_SKILL_CATEGORY_MAP[s.category] || s.category) === cat),
  })).filter((g) => g.items.length > 0);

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
              <span>Open to Software Java &amp; Full-Stack Opportunities</span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight mb-3">
              Hi, I'm <span className="text-brand-600 dark:text-brand-400">{profile?.name || "Divya A"}</span>
            </h1>

            <h2 className="text-2xl sm:text-3xl font-bold text-slate-700 dark:text-slate-200 mb-5">
              {profile?.role || DEFAULT_PROFILE.role}
            </h2>

            <p className="text-slate-600 dark:text-slate-400 max-w-xl mb-8 leading-relaxed text-base sm:text-lg">
              {profile?.tagline || DEFAULT_PROFILE.tagline}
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

      {/* ============ 4. EXPERIENCE ============ */}
      {experience.length > 0 && (
        <section id="experience" className="section scroll-mt-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <h2 className="section-title">Experience</h2>
            <p className="section-subtitle">Hands-on industry and cloud engineering experience.</p>
          </motion.div>

          <div className="max-w-3xl">
            {experience.map((item, index) => (
              <TimelineItem
                key={item._id || item.jobTitle}
                title={item.jobTitle}
                subtitle={item.company}
                period={
                  item.startDate
                    ? `${item.startDate}${item.endDate ? ` – ${item.endDate}` : " – Present"}`
                    : item.endDate || ""
                }
                description={item.description}
                tags={item.technologies}
                isLast={index === experience.length - 1}
              />
            ))}
          </div>
        </section>
      )}

      {/* ============ 5. PROJECTS ============ */}
      <section id="projects" className="section scroll-mt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Practical AI/ML, cloud, and full-stack software engineering solutions.</p>
        </motion.div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
          {projects.map((project) => (
            <ProjectCard key={project._id || project.title} project={project} />
          ))}
        </div>
      </section>

      {/* ============ 6. EDUCATION ============ */}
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
              period={
                item.startYear
                  ? `${item.startYear} – ${item.endYear || "Present"}`
                  : item.endYear || ""
              }
              description={item.description}
              grade={item.grade}
              isLast={index === education.length - 1}
            />
          ))}
        </div>
      </section>

      {/* ============ 7. CERTIFICATIONS ============ */}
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6 max-w-4xl">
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
                {(cert.extra || cert.credentialId) && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-auto pt-2 border-t border-slate-100 dark:border-slate-800/80">
                    {cert.extra || cert.credentialId}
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

      {/* ============ 8. ACHIEVEMENTS & ACTIVITIES ============ */}
      <section id="achievements" className="section scroll-mt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2 className="section-title">Achievements</h2>
          <p className="section-subtitle">Campus leadership and community involvement.</p>
        </motion.div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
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

            {/* Portfolio */}
            <div className="card p-4 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-950/50 flex items-center justify-center shrink-0">
                <Globe size={18} className="text-brand-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Portfolio</p>
                <a
                  href={profile?.portfolioUrl || DEFAULT_PROFILE.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold hover:text-brand-600 transition-colors truncate block"
                >
                  {(profile?.portfolioUrl || DEFAULT_PROFILE.portfolioUrl).replace(/^https?:\/\//, "")}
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
                  {profile?.location || DEFAULT_PROFILE.location}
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
