const db = require("../models");
const Enquery = db.enquiry;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  
  // Validate request
  if (!req.body.color) {
    res.status(400).send({
      message: "Content can not be empty!"
    });
    return;
  }

  // Create a Enquiry
  const enquiry = {
    colorid: req.body.color,
    patternid: req.body.pattern.type,
    joint: req.body.joint,
    crate: req.body.crate,
    type_version: req.body.measurements.type,
    createdat: new Date().toISOString()
  };
  
  // Save Enquiry in the database
  Enquery.create(enquiry)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while creating the Enquiry."
      });
    });
};