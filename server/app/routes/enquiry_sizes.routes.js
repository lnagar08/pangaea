module.exports = app => {
  const enquiries_sizes = require("../controllers/enquiry_sizes.controller");

  var router = require("express").Router();

  router.post("/", enquiries_sizes.create);

  app.use("/api/enquiry_sizes", router);
};