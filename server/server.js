require('dotenv').config({ path: ['.env'] });
const express = require("express");
// const bodyParser = require("body-parser"); /* deprecated */
const cors = require("cors");

const app = express();

var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));

// parse requests of content-type - application/json
app.use(express.json());  /* bodyParser.json() is deprecated */

// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));   /* bodyParser.urlencoded() is deprecated */

const db = require("./app/models");
//const multer = require('multer');
db.sequelize.sync();
// // drop the table if it already exists
// db.sequelize.sync({ force: true }).then(() => {
//   console.log("Drop and re-sync db.");
// });
 
// simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to Metropolian Calculation Application." });
});

require("./app/routes/color.routes")(app);
require("./app/routes/pattern.routes")(app);
require("./app/routes/size.routes")(app);
require("./app/routes/enquiry.routes")(app);
require("./app/routes/wall.routes")(app);
require("./app/routes/wall_doors.routes")(app);
require("./app/routes/wall_windows.routes")(app);
require("./app/routes/enquiry_sizes.routes")(app);
require("./app/routes/user.routes")(app);

// set port, listen for requests
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});