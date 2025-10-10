module.exports = (sequelize, Sequelize) => {
  const Wall = sequelize.define("wall_tbl", {
    enquiryid: {
      type: Sequelize.NUMBER
    },
    corner: {
      type: Sequelize.NUMBER
    },
    length: {
        type: Sequelize.NUMBER
    },
    height: {
        type: Sequelize.NUMBER
    }
  },{
    timestamps: false    
  });

  return Wall;
};