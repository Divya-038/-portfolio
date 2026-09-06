const buildCrudRoutes = require("./buildCrudRoutes");
const educationController = require("../controllers/educationController");

module.exports = buildCrudRoutes(educationController);
