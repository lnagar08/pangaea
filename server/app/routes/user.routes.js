module.exports = app => {
  const users = require("../controllers/auth.controller.js");

  var router = require("express").Router();

  router.post("/", users.auth);

  app.use("/api/admin/auth", router);
};