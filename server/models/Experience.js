const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema(
  {
    jobTitle: { type: String, required: true },
    company: { type: String, required: true },
    startDate: { type: String, required: true },
    endDate: { type: String, default: "Present" },
    description: { type: String, default: "" },
    technologies: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Experience", experienceSchema);
