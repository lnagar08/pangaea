module.exports = app => {
  const colors = require("../controllers/colors.controller.js");

  var router = require("express").Router();

  router.get("/", colors.findAll);

  router.get("/:id", colors.findOne);

  app.use("/api/colors", router);
};