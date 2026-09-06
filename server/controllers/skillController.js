const Skill = require("../models/Skill");
const buildCrudController = require("./crudFactory");

module.exports = buildCrudController(Skill, "Skills");
