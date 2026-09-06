const buildCrudRoutes = require("./buildCrudRoutes");
const experienceController = require("../controllers/experienceController");

module.exports = buildCrudRoutes(experienceController);
