module.exports = app => {
  const wall = require("../controllers/wall.controller");

  var router = require("express").Router();

  router.post("/", wall.create);

  app.use("/api/wall", router);
};