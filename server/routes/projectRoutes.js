const buildCrudRoutes = require("./buildCrudRoutes");
const projectController = require("../controllers/projectController");

module.exports = buildCrudRoutes(projectController);
