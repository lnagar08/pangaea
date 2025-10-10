module.exports = (sequelize, Sequelize) => {
  const EnquirySizes = sequelize.define("enquiries_sizes", {
    enquiryid: {
      type: Sequelize.NUMBER
    },
    sizeid: {
      type: Sequelize.NUMBER
    },
    percentage: {
        type: Sequelize.NUMBER
    }
  },{
    timestamps: false    
  });

  return EnquirySizes;
};