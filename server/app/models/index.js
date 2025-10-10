const dbConfig = require("../config/db.config.js");

const Sequelize = require("sequelize");
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  operatorsAliases: false,

  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.colors = require("./colors.model.js")(sequelize, Sequelize);
db.pattern = require("./patterns.model.js")(sequelize, Sequelize);
db.size = require("./sizes.model.js")(sequelize, Sequelize);
db.enquiry = require("./enquiry.model.js")(sequelize, Sequelize);
db.wall = require("./wall.model.js")(sequelize, Sequelize);
db.doors = require("./wall_doors.model.js")(sequelize, Sequelize);
db.windows = require("./wall_windows.model.js")(sequelize, Sequelize);
db.enquiry_sizes = require("./enquiry_size.model.js")(sequelize, Sequelize);

module.exports = db;