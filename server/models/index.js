'use strict';

const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const process = require('process');
const basename = path.basename(__filename);
const env = process.env.NODE_ENV || 'development';
const config = require(__dirname + '/../config/config.json')[env];
const db = {};

let sequelize;
if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  sequelize = new Sequelize(config.database, config.username, config.password, config);
}

fs
  .readdirSync(__dirname)
  .filter(file => {
    return (
      file.indexOf('.') !== 0 &&
      file !== basename &&
      file.slice(-3) === '.js' &&
      file.indexOf('.test.js') === -1
    );
  })
  .forEach(file => {
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    db[model.name] = model;
  });

Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});


sequelize.sync({ alter: false })
  .then(() => {
    console.log('nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn')
  })
  .catch((error) => {
    console.log(error, 'error in sequwlize')
  })

/// PRODUCT TABLE KEYS //////////
db.product.belongsTo(db.category, { foreignKey: "category_id", as: "category" });
db.product.hasMany(db.label, { foreignKey: "product_id", as: "productLabel" });
db.product.hasMany(db.product_image, { foreignKey: "product_id", as: "productImage" });
db.product.hasMany(db.label_value, { foreignKey: "product_id", as: "productLabelValue" });

db.product_image.belongsTo(db.product, { foreignKey: "product_id", as: "productOfImage" });
db.aboutus_image.belongsTo(db.cms, { foreignKey: "aboutus_id", as: "aboutusOfImage" });

///// LABEL VALUE  KEYS////////////////
db.label_value.belongsTo(db.product, { foreignKey: "product_id", as: "productOfLabelValue" });
db.label_value.belongsTo(db.label, { foreignKey: "label_id", as: "LabelValue" });
db.label.belongsTo(db.product, { foreignKey: "product_id", as: "productOfLabel" });
db.label.hasMany(db.label_value, { foreignKey: "label_id", as: "labelValue" });


///// BOOKING KEYS /////////
db.booking.belongsTo(db.product, { foreignKey: "product_id", as: "bookingProduct" })
db.booking.belongsTo(db.user, { foreignKey: "user_id", as: "bookingUser" })
db.booking.belongsTo(db.promo_code, { foreignKey: "promo_id", as: "bookingPromo" })

////// CMS IMAGES ////////
db.cms.hasMany(db.aboutus_image, { foreignKey: "aboutus_id", as: "aboutusImage" });

////// RATING ////////
db.rating.belongsTo(db.product, { foreignKey: "product_id", as: "productRating" });
db.rating.belongsTo(db.user, { foreignKey: "user_id", as: "userRating" });



db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
