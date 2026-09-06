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

const skillCategoryOrder = ["Programming", "Frontend", "Database", "Cloud", "Backend", "Other"];

// ── Hardcoded sections not stored in DB ────────────────────────────────────
const ACHIEVEMENTS = [
  {
    id: "hackathon",
    icon: "🏆",
    title: "Hackathon Participant",
    subtitle: "Career Roadmap Hackathon",
    description:
      "Participated in a hackathon focused on building a strong foundation in programming and software development through continuous learning and gaining practical experience by working on projects and internships.",
  },
  {
    id: "gfg",
    icon: "🌟",
    title: "GeeksforGeeks Campus Mantri",
    subtitle: "GeeksforGeeks",
    description:
      "Represented GeeksforGeeks on campus by promoting technical learning initiatives, organizing coding events, and increasing student engagement with the platform.",
  },
];

const LANGUAGES = [
  { name: "English", flag: "🇬🇧", level: "Professional" },
  { name: "Kannada", flag: "🇮🇳", level: "Native" },
  { name: "Telugu", flag: "🇮🇳", level: "Conversational" },
];

const CERT_DETAILS = {
  "Introduction to Machine Learning": {
    badge: "Elite",
    extra: "12-week course · 63% consolidated score",
    icon: "🎓",
  },
  "Google Associate Cloud Engineer": {
    badge: "Google",
    icon: "☁️",
  },
  "Microsoft Azure Fundamentals": {
    badge: "Microsoft",
    icon: "🔷",
  },
};
// ──────────────────────────────────────────────────────────────────────────

const Home = () => {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [education, setEducation] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadAll = async () => {
      try {
        const [p, proj, sk, edu, cert] = await Promise.all([
          api.get("/profile"),
          api.get("/projects"),
          api.get("/skills"),
          api.get("/education"),
          api.get("/certifications"),
        ]);
        setProfile(p.data.data);
        setProjects(proj.data.data);
        setSkills(sk.data.data);
        setEducation(edu.data.data);
        setCertifications(cert.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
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
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  const groupedSkills = skillCategoryOrder
    .map((cat) => ({ category: cat, items: skills.filter((s) => s.category === cat) }))
    .filter((g) => g.items.length > 0);

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);
  const displayProjects = featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 6);

  return (
    <div>
      {/* ============ HERO ============ */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-16 overflow-hidden"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/60 via-white to-white dark:from-brand-950/20 dark:via-slate-950 dark:to-slate-950" />
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-brand-300/20 dark:bg-brand-800/10 rounded-full blur-3xl -z-10" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-brand-200/20 dark:bg-brand-900/10 rounded-full blur-3xl -z-10" />

        <div className="section grid md:grid-cols-[1.2fr,0.8fr] gap-12 items-center py-0">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <p className="text-brand-600 dark:text-brand-400 font-medium mb-4">
              👋 Hi, I'm
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight mb-4">
              {profile?.name || "Divya A"}
            </h1>
            <h2 className="text-xl sm:text-2xl font-medium text-slate-500 dark:text-slate-400 mb-6">
              {profile?.role || "Software Engineer"}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl mb-8 leading-relaxed">
              {profile?.tagline ||
                "Computer Science Engineering student passionate about Software Engineering, Cloud Computing, Python, and building practical technology solutions."}
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <a href="#projects" className="btn-primary">
                View My Projects <ArrowRight size={16} />
              </a>
              <a href="#contact" className="btn-secondary">
                Contact Me <Mail size={16} />
              </a>
              {profile?.resumeUrl ? (
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn-secondary">
                  Download Resume <Download size={16} />
                </a>
              ) : (
                <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn-secondary">
                  Download Resume <Download size={16} />
                </a>
              )}
            </div>

            <div className="flex items-center gap-3">
              {profile?.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-brand-400 transition-all duration-200"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>
              )}
              {profile?.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-brand-400 transition-all duration-200"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
              )}
              {profile?.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-brand-400 transition-all duration-200"
                  aria-label="Email"
                >
                  <Mail size={18} />
                </a>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="justify-self-center"
          >
            <div className="relative group">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-brand-500 via-indigo-500 to-purple-500 rounded-full blur-md opacity-70 group-hover:opacity-100 transition duration-500"></div>
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 p-1.5 shadow-2xl shadow-brand-600/30">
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

      {/* ============ ABOUT ============ */}
      <section id="about" className="section">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Get to know a bit more about who I am.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line"
          >
            {profile?.about ||
              "Computer Science Engineering student with a strong foundation in Python, software development, cloud technologies, databases, and problem-solving.\n\nInterested in Software Engineering and Cloud Computing, with hands-on experience building practical projects and learning modern technologies.\n\nSeeking an internship to apply technical skills, gain industry experience, and contribute to real-world software solutions."}
          </motion.p>

          <div className="grid grid-cols-2 gap-4">
            {(profile?.stats || []).map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                className="card p-5 text-center"
              >
                <p className="font-display text-3xl font-bold text-brand-600">
                  {stat.value}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SKILLS ============ */}
      <section id="skills" className="section">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2 className="section-title">Skills</h2>
          <p className="section-subtitle">Technologies and tools I work with.</p>
        </motion.div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : groupedSkills.length === 0 ? (
          <EmptyState title="No skills added yet" subtitle="Add skills from the admin dashboard." />
        ) : (
          <div className="space-y-10">
            {groupedSkills.map((group) => (
              <div key={group.category}>
                <h3 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-5 bg-brand-500 rounded-full inline-block" />
                  {group.category === "Cloud" ? "Tools & Cloud" : group.category}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  {group.items.map((skill) => (
                    <SkillCard key={skill._id} skill={skill} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ============ PROJECTS ============ */}
      <section id="projects" className="section">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="flex items-end justify-between flex-wrap gap-4"
        >
          <div>
            <h2 className="section-title">Projects</h2>
            <p className="section-subtitle">A selection of things I've built.</p>
          </div>
        </motion.div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : displayProjects.length === 0 ? (
          <EmptyState title="No projects added yet" subtitle="Add projects from the admin dashboard." />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayProjects.map((project, i) => (
              <motion.div
                key={project._id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* ============ EDUCATION ============ */}
      <section id="education" className="section">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">My academic background.</p>
        </motion.div>

        {education.length === 0 && !loading ? (
          <EmptyState title="No education records added yet" />
        ) : (
          <div>
            {education.map((edu, i) => (
              <TimelineItem
                key={edu._id}
                title={edu.degree}
                subtitle={edu.institution}
                period={`${edu.startYear} – ${edu.endYear}`}
                description={edu.description}
                tags={edu.grade ? [edu.grade] : []}
                isLast={i === education.length - 1}
              />
            ))}
          </div>
        )}
      </section>

      {/* ============ CERTIFICATIONS ============ */}
      <section id="certifications" className="section">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">Courses and credentials I've earned.</p>
        </motion.div>

        {certifications.length === 0 && !loading ? (
          <EmptyState title="No certifications added yet" />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {certifications.map((cert, i) => {
              const extra = CERT_DETAILS[cert.name] || {};
              return (
                <motion.div
                  key={cert._id}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                >
                  <div className="card p-5 flex gap-4 h-full">
                    <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center shrink-0 text-2xl">
                      {extra.icon || <Award size={20} className="text-brand-600" />}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-sm leading-snug mb-1">{cert.name}</h3>
                      <p className="text-sm text-brand-600 dark:text-brand-400 font-medium">
                        {cert.issuer}
                      </p>
                      {cert.date && (
                        <p className="text-xs text-slate-400 mt-1">{cert.date}</p>
                      )}
                      {extra.extra && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{extra.extra}</p>
                      )}
                      {extra.badge && (
                        <span className="badge mt-2 inline-block">{extra.badge} Certified</span>
                      )}
                      {cert.url && (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs text-brand-600 hover:text-brand-700 inline-flex items-center gap-1 mt-2"
                        >
                          View credential <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      {/* ============ ACHIEVEMENTS ============ */}
      <section id="achievements" className="section">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2 className="section-title">Achievements & Activities</h2>
          <p className="section-subtitle">Milestones and community contributions.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {ACHIEVEMENTS.map((item, i) => (
            <motion.div
              key={item.id}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <div className="card p-6 h-full flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center shrink-0 text-2xl">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-display font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-brand-600 dark:text-brand-400 font-medium mb-2">
                    {item.subtitle}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ LANGUAGES ============ */}
      <section id="languages" className="section">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2 className="section-title">Languages</h2>
          <p className="section-subtitle">Languages I can communicate in.</p>
        </motion.div>

        <div className="flex flex-wrap gap-4">
          {LANGUAGES.map((lang, i) => (
            <motion.div
              key={lang.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
            >
              <div className="card px-6 py-5 flex items-center gap-4 hover:border-brand-300 dark:hover:border-brand-700 transition-all duration-200">
                <span className="text-3xl">{lang.flag}</span>
                <div>
                  <p className="font-semibold">{lang.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{lang.level}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ CONTACT ============ */}
      <section id="contact" className="section">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Interested in collaborating, internships, or just want to say hi? Send me a message.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr,1.5fr] gap-12 items-start">
          {/* Contact info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="space-y-4"
          >
            <div className="card p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center shrink-0">
                <Mail size={18} className="text-brand-600" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Email</p>
                <a
                  href="mailto:divya.a.0213@gmail.com"
                  className="text-sm font-medium hover:text-brand-600 transition-colors"
                >
                  divya.a.0213@gmail.com
                </a>
              </div>
            </div>

            <div className="card p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center shrink-0">
                <Phone size={18} className="text-brand-600" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Phone</p>
                <a
                  href="tel:+917483090696"
                  className="text-sm font-medium hover:text-brand-600 transition-colors"
                >
                  +91-7483090696
                </a>
              </div>
            </div>

            <div className="card p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center shrink-0">
                <Github size={18} className="text-brand-600" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">GitHub</p>
                <a
                  href="https://github.com/Divya-038"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium hover:text-brand-600 transition-colors"
                >
                  github.com/Divya-038
                </a>
              </div>
            </div>

            <div className="card p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center shrink-0">
                <Linkedin size={18} className="text-brand-600" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">LinkedIn</p>
                <a
                  href="https://www.linkedin.com/in/divya-a-4b00aa2a7"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium hover:text-brand-600 transition-colors"
                >
                  linkedin.com/in/divya-a-4b00aa2a7
                </a>
              </div>
            </div>

            <div className="card p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-brand-600" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Location</p>
                <p className="text-sm font-medium">Kambalahalli, Gudibanda, Chikkaballapur, Karnataka</p>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            onSubmit={handleSubmit}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="grid sm:grid-cols-2 gap-5"
          >
            <input
              type="text"
              id="contact-name"
              placeholder="Your Name"
              className="input-field"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              type="email"
              id="contact-email"
              placeholder="Your Email"
              className="input-field"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              type="text"
              id="contact-subject"
              placeholder="Subject"
              className="input-field sm:col-span-2"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
            />
            <textarea
              id="contact-message"
              placeholder="Your Message"
              rows={5}
              className="input-field sm:col-span-2"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button
              type="submit"
              id="contact-submit"
              disabled={submitting}
              className="btn-primary sm:col-span-2 sm:w-fit"
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </motion.form>
        </div>
      </section>
    </div>
  );
};

export default Home;
