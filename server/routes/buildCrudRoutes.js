const express = require("express");
const { protect } = require("../middleware/auth");

// Builds standard GET(all)/GET(one)/POST/PUT/DELETE routes.
// GET routes are public (so the public site can display data),
// mutating routes require a valid admin JWT.
const buildCrudRoutes = (controller) => {
  const router = express.Router();

  router.get("/", controller.getAll);
  router.get("/:id", controller.getOne);
  router.post("/", protect, controller.createOne);
  router.put("/:id", protect, controller.updateOne);
  router.delete("/:id", protect, controller.deleteOne);

  return router;
};

module.exports = buildCrudRoutes;
