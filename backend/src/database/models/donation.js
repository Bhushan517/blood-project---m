'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Donation extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Donation.belongsTo(models.Donor, { foreignKey: 'donorId', as: 'donor' });
      Donation.belongsTo(models.BloodRequest, { foreignKey: 'requestId', as: 'request' });
    }
  }
  Donation.init({
    donorId: { type: DataTypes.INTEGER, allowNull: false },
    requestId: { type: DataTypes.INTEGER, allowNull: false },
    date: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }
  }, {
    sequelize,
    modelName: 'Donation',
  });
  return Donation;
};