const db = require("../models");
const Wall = db.wall;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  
  // Validate request
  if (!req.body.enquiryid) {
    res.status(400).send({
      message: "Content can not be empty!"
    });
    return;
  }

  // Create a Enquiry
  const walls = {
    enquiryid: req.body.enquiryid,
    corner: req.body.corner,
    length: req.body.length,
    height: req.body.height
  };
  
  // Save Enquiry in the database
  Wall.create(walls)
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