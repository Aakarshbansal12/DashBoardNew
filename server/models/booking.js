const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('booking', {
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    product_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('0','1'),
      allowNull: true,
      defaultValue: "1"
    },
    start_date: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    end_date: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    delivery_amount: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    return_amount: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    promo_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    booking_code: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    booking_date: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    booking_time: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    }
  }, {
    sequelize,
    tableName: 'booking',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};
