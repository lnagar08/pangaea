module.exports = app => {
  const size = require("../controllers/sizes.controller");

  var router = require("express").Router();

  router.get("/", size.findAll);

  app.use("/api/sizes", router);
};