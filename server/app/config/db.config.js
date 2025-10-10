module.exports = {
  HOST: "localhost",
  USER: "postgres",
  PASSWORD: "Lnagar08!@#",
  DB: "pangaeaDB",
  dialect: "postgres",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};