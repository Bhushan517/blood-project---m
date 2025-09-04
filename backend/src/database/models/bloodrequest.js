'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class BloodRequest extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      BloodRequest.belongsTo(models.User, { foreignKey: 'requesterId', as: 'requester' });
      BloodRequest.belongsTo(models.Hospital, { foreignKey: 'hospitalId', as: 'hospital' });
      BloodRequest.hasMany(models.Donation, { foreignKey: 'requestId', as: 'donations' });
    }
  }
  BloodRequest.init({
    requesterId: { type: DataTypes.INTEGER, allowNull: false },
    patientName: { type: DataTypes.STRING, allowNull: false },
    bloodGroup: { type: DataTypes.ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'), allowNull: false },
    units: { type: DataTypes.INTEGER, allowNull: false },
    hospitalId: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.ENUM('PENDING', 'FULFILLED', 'CANCELLED'), allowNull: false, defaultValue: 'PENDING' }
  }, {
    sequelize,
    modelName: 'BloodRequest',
  });
  return BloodRequest;
};