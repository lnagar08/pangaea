const db = require("../models");
const Patterns = db.pattern;
const Op = db.Sequelize.Op;

exports.findAll = (req, res) => {
  //console.log(res);
  Patterns.findAll()
  .then(data =>{
    res.send(data);
  })
  .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while retrieving Patterns."
      });
    });
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Patterns.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Pattern with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Pattern with id=" + id
      });
    });
};

exports.create = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded.' });
  }

  // Access the text data from req.body
  
  const patternData = {
    name: req.body.pattern_name,
    type: req.body.stone_type,
    file: `/assets/images/${req.file.filename}`
  };
  // Save Pattern in the database
  Patterns.create(patternData)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while creating the Pattern."
      });
    });
};

exports.update = (req, res) => {
  const id = req.params.id;
  
  const patternData = !req.file ? 
  {
    name: req.body.pattern_name,
    type: req.body.stone_type,
  } : 
  {
    name: req.body.pattern_name,
    type: req.body.stone_type,
    file: `/assets/images/${req.file.filename}`
  };
 
  Patterns.update(patternData, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Pattern was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update pattern with id=${id}. Maybe pattern was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating pattern with id=" + id
      });
    });
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Patterns.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Pattern item was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete pattern item with id=${id}. Maybe pattern item was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete pattern item with id=" + id
      });
    });
};