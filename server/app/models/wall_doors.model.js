module.exports = (sequelize, Sequelize) => {
  const Doors = sequelize.define("wall_doors", {
    wallid: {
      type: Sequelize.NUMBER
    },
    width: {
      type: Sequelize.NUMBER
    },
    height: {
        type: Sequelize.NUMBER
    }
  },{
    timestamps: false    
  });

  return Doors;
};