const Project = require("../models/Project");
const buildCrudController = require("./crudFactory");

module.exports = buildCrudController(Project, "Projects");
