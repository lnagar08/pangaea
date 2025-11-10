module.exports = app => {
  const colors = require("../controllers/colors.controller.js");
  const uploadMiddleware = require("../middleware/uploadMiddleware.js");

  var router = require("express").Router();

  router.get("/", colors.findAll);

  router.get("/:id", colors.findOne);

  router.post("/admin/add", uploadMiddleware, colors.create);

  router.put("/admin/update/:id", uploadMiddleware, colors.update);

  router.delete("/admin/delete/:id", colors.delete);

  app.use("/api/colors", router);
};