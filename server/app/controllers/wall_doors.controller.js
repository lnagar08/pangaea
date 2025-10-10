const db = require("../models");
const Doors = db.doors;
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
  const door = {
    wallid: req.body.wallid,
    width: req.body.width,
    height: req.body.height
  };
  
  // Save Enquiry in the database
  Doors.create(door)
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