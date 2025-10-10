const db = require("../models");
const Windows = db.windows;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  
  // Validate request
  if (!req.body.wallid) {
    res.status(400).send({
      message: "Content can not be empty!"
    });
    return;
  }

  // Create a Enquiry
  const windows = {
    wallid: req.body.wallid,
    width: req.body.width,
    height: req.body.height
  };
  
  // Save Enquiry in the database
  Windows.create(windows)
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