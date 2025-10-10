module.exports = (sequelize, Sequelize) => {
  const Size = sequelize.define("size", {
    label: {
      type: Sequelize.STRING
    },
    type: {
      type: Sequelize.STRING
    }
  },{
    timestamps: false    
  });

  return Size;
};