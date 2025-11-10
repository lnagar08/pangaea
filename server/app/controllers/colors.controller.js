const db = require("../models");
const multer = require("multer");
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

exports.create = (req, res) => {
  //console.log(req);
  // Multer middleware runs before this function
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded.' });
  }

  // Access the text data from req.body
  
  const colorData = {
    name: req.body.color_name,
    file: `/assets/images/${req.file.filename}`
  };
  // Save Tutorial in the database
  Colors.create(colorData)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while creating the Color item."
      });
    });

};

exports.update = (req, res) => {
  const id = req.params.id;
  
  const colorData = !req.file ? 
  {
    name: req.body.color_name,
  } : 
  {
    name: req.body.color_name,
    file: `/assets/images/${req.file.filename}`
  };
  //console.log(colorData);
  Colors.update(colorData, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Colors was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update Colors with id=${id}. Maybe Colors was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating Colors with id=" + id
      });
    });
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Colors.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Color item was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete color item with id=${id}. Maybe color item was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete color item with id=" + id
      });
    });
};