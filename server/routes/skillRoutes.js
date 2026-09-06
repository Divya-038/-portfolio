const buildCrudRoutes = require("./buildCrudRoutes");
const skillController = require("../controllers/skillController");

module.exports = buildCrudRoutes(skillController);
