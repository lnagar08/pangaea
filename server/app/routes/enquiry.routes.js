module.exports = app => {
  const enquiry = require("../controllers/enquiry.controller");

  var router = require("express").Router();

  router.post("/", enquiry.create);

  router.get("/admin", enquiry.findAll);

  router.get("/admin/:id", enquiry.getWalls);

  app.use("/api/enquiries", router);
};