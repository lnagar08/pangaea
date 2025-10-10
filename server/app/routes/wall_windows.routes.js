module.exports = app => {
  const windows = require("../controllers/wall_windows.controller");

  var router = require("express").Router();

  router.post("/", windows.create);

  app.use("/api/windows", router);
};