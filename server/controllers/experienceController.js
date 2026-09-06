const Experience = require("../models/Experience");
const buildCrudController = require("./crudFactory");

module.exports = buildCrudController(Experience, "Experience");
