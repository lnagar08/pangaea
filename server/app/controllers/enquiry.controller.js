const db = require("../models");
const dbService = require("../config/db.service");
//const { where } = require("sequelize");
const Enquery = db.enquiry;
const Wall = db.wall;
const Door = db.doors;
const Windows = db.windows;
const Sizes = db.enquiry_sizes;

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

exports.findAll = (req, res) => {
  const query = `select enquiries.*, 
  colors.name as color_name, 
  colors.file as color_image, 
  patterns.name as pattern_name, 
  patterns.file as pattern_image
  from enquiries
  left join colors on colors.id = enquiries.colorid
  left join patterns on patterns.id = enquiries.patternid
  order by enquiries.createdat DESC
  `;

  dbService.excuteQuery(query, [])
  .then(data =>{
    res.send(data);
  })
  .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while retrieving enquiries."
      });
    });
};

exports.getWalls = async (req, res, next) => {
  try {
    const id = req.params.id;
    // 1. Fetch all walls from the database
    // Use { raw: true } to get plain JavaScript objects directly from Sequelize
    const wallsData = await Wall.findAll({ 
      where: { enquiryid: id },
      raw: true 
    }); 
    
    // 2. Use Promise.all to handle multiple asynchronous door lookups concurrently
    const wallsArr =  await Promise.all(wallsData.map(async (item) => {
      // Create a new object to avoid potential mutation issues, though 'raw: true' helps
      const newItem = { ...item }; 
      
      // Await the door data for the current wall item
      const doors = await Door.findAll({ 
        where: { wallid: item.id },
        raw: true // Get plain data for doors as well
      });

      const windows = await Windows.findAll({ 
        where: { wallid: item.id },
        raw: true // Get plain data for doors as well
      });
      
      const query = `select sizes.label, enquiries_sizes.percentage from enquiries_sizes
      left join sizes on sizes.id = enquiries_sizes.sizeid
      where enquiries_sizes.enquiryid = ${id}
      `;
      const sizes = await dbService.excuteQuery(query, [])
     
      // Assign the resolved doors data to the newItem object
      newItem.doors = doors;
      newItem.windows = windows;
      newItem.sizes = sizes;
      
      return newItem;
    }));

    // 3. Send the complete, structured data in the response
    res.status(200).json(wallsArr);

  } catch (error) {
    next(error)
    res.status(500).json({ message: "An error occurred while fetching data." });
  }
};
