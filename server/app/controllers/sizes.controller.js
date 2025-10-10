const db = require("../models");
const Sizes = db.size;
const Op = db.Sequelize.Op;

exports.findAll = (req, res) => {
  //console.log(res);
  Sizes.findAll()
  .then(data =>{
    res.send(data);
  })
  .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while retrieving Size."
      });
    });
};