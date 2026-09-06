const Education = require("../models/Education");
const buildCrudController = require("./crudFactory");

module.exports = buildCrudController(Education, "Education");
