const mongoose = require("mongoose");

const statSchema = new mongoose.Schema(
  {
    label: { type: String, required: true },
    value: { type: String, required: true },
  },
  { _id: false }
);

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, default: "Your Name" },
    role: { type: String, default: "Full-Stack Software Engineer" },
    tagline: {
      type: String,
      default: "I build fast, reliable, and user-friendly web applications.",
    },
    about: {
      type: String,
      default:
        "Replace this with a short personal introduction, your career objective, and what you're focused on right now.",
    },
    profileImage: { type: String, default: "" },
    resumeUrl: { type: String, default: "" },
    email: { type: String, default: "you@example.com" },
    phone: { type: String, default: "" },
    github: { type: String, default: "https://github.com/yourusername" },
    linkedin: { type: String, default: "https://linkedin.com/in/yourusername" },
    portfolioUrl: { type: String, default: "" },
    location: { type: String, default: "" },
    stats: {
      type: [statSchema],
      default: [
        { label: "Projects Completed", value: "0" },
        { label: "Technologies", value: "0" },
        { label: "Certifications", value: "0" },
        { label: "Years Experience", value: "0" },
      ],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", profileSchema);
