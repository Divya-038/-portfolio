const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        "Languages",
        "AI Tools",
        "Frontend",
        "Backend",
        "Databases",
        "Tools & Cloud",
        "Core Strengths",
        "Database",
        "Cloud",
        "Programming",
        "Other",
      ],
    },
    level: { type: Number, min: 0, max: 100, default: 70 },
    icon: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Skill", skillSchema);
