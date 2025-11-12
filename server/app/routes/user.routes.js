module.exports = app => {
  const users = require("../controllers/auth.controller.js");

  var router = require("express").Router();

  router.post("/auth", users.auth);

  router.post("/change_password", users.changePassword);


  app.use("/api/admin", router);
};