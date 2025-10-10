module.exports = app => {
  const pattern = require("../controllers/patterns.controller");

  var router = require("express").Router();

  router.get("/", pattern.findAll);

  app.use("/api/patterns", router);
};