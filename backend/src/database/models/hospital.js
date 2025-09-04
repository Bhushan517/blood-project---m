'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Hospital extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Hospital.hasMany(models.BloodRequest, { foreignKey: 'hospitalId', as: 'requests' });
    }
  }
  Hospital.init({
    name: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.STRING, allowNull: false },
    contact: { type: DataTypes.STRING, allowNull: false },
    latitude: { type: DataTypes.DECIMAL(10, 7), allowNull: false },
    longitude: { type: DataTypes.DECIMAL(10, 7), allowNull: false },
    bedAvailability: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    bloodAvailability: { type: DataTypes.JSON, allowNull: true }
  }, {
    sequelize,
    modelName: 'Hospital',
  });
  return Hospital;
};