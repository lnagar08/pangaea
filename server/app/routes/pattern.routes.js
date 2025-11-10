module.exports = app => {
  const pattern = require("../controllers/patterns.controller");
  const uploadMiddleware = require("../middleware/uploadMiddleware.js");

  var router = require("express").Router();

  router.get("/", pattern.findAll);

  router.get("/:id", pattern.findOne);

  router.post("/admin/add", uploadMiddleware, pattern.create);

  router.put("/admin/update/:id", uploadMiddleware, pattern.update);

  router.delete("/admin/delete/:id", pattern.delete);

  app.use("/api/patterns", router);
};