const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema(
  {
    jobTitle: { type: String, required: true },
    company: { type: String, default: "" },
    startDate: { type: String, default: "" },
    endDate: { type: String, default: "" },
    description: { type: String, default: "" },
    technologies: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Experience", experienceSchema);
