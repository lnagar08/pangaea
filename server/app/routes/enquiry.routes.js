module.exports = app => {
  const enquiry = require("../controllers/enquiry.controller");

  var router = require("express").Router();

  router.post("/", enquiry.create);

  app.use("/api/enquiry", router);
};