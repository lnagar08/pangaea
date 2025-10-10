module.exports = (sequelize, Sequelize) => {
  const Windows = sequelize.define("wall_windows", {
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

  return Windows;
};