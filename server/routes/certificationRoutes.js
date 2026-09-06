const buildCrudRoutes = require("./buildCrudRoutes");
const certificationController = require("../controllers/certificationController");

module.exports = buildCrudRoutes(certificationController);
