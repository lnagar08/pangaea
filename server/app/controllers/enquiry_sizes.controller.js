const db = require("../models");
const EnquirySizes = db.enquiry_sizes;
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
  const size = {
    enquiryid: req.body.enquiryid,
    sizeid: req.body.id,
    percentage: req.body.percentage
  };
  
  // Save Enquiry in the database
  EnquirySizes.create(size)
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