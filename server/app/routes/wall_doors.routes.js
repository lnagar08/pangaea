module.exports = app => {
  const doors = require("../controllers/wall_doors.controller");

  var router = require("express").Router();

  router.post("/", doors.create);

  app.use("/api/doors", router);
};