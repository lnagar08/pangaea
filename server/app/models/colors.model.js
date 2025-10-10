module.exports = (sequelize, Sequelize) => {
  const Colors = sequelize.define("color", {
    name: {
      type: Sequelize.STRING
    },
    file: {
      type: Sequelize.STRING
    }
  },{
    timestamps: false    
  });

  return Colors;
};