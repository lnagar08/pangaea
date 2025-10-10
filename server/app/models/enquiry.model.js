module.exports = (sequelize, Sequelize) => {
  const Enquery = sequelize.define("enquiries", {
    colorid: {
      type: Sequelize.NUMBER
    },
    patternid: {
      type: Sequelize.NUMBER
    },
    joint: {
        type: Sequelize.STRING
    },
    crate: {
        type: Sequelize.STRING
    },
    type_version: {
        type: Sequelize.STRING
    },
    createdat: {
        type: Sequelize.DATE
    }
  },{
    timestamps: false    
  });

  return Enquery;
};