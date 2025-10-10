module.exports = (sequelize, Sequelize) => {
  const Pattern = sequelize.define("pattern", {
    name: {
      type: Sequelize.STRING
    },
    file: {
      type: Sequelize.STRING
    }
  },{
    timestamps: false    
  });

  return Pattern;
};