module.exports = (sequelize, Sequelize) => {
  const Users = sequelize.define("tbl_user", {
    first_name: {
      type: Sequelize.STRING
    },
    last_name: {
      type: Sequelize.STRING
    },
    email: {
      type: Sequelize.STRING
    },
    password: {
      type: Sequelize.STRING
    },
    profile_pic: {
      type: Sequelize.STRING
    },
    delete_remove: {
      type: Sequelize.NUMBER
    },
    datetime: {
      type: Sequelize.DATE
    },
    status: {
      type: Sequelize.NUMBER
    }
  },{
    timestamps: false    
  });

  return Users;
};