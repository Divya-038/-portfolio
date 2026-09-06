const Certification = require("../models/Certification");
const buildCrudController = require("./crudFactory");

module.exports = buildCrudController(Certification, "Certifications");
