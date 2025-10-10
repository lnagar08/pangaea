const db = require("../models");
const Colors = db.colors;
const Op = db.Sequelize.Op;

exports.findAll = (req, res) => {
  Colors.findAll()
  .then(data =>{
    res.send(data);
  })
  .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while retrieving colors."
      });
    });
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Colors.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Colors with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Colors with id=" + id
      });
    });
};