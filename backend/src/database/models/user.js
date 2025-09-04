'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      User.hasOne(models.Donor, { foreignKey: 'userId', as: 'donorProfile' });
      User.hasMany(models.BloodRequest, { foreignKey: 'requesterId', as: 'bloodRequests' });
    }
  }
  User.init({
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
    phone: { type: DataTypes.STRING, allowNull: true },
    password: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM('ADMIN', 'DONOR', 'SEEKER'), allowNull: false, defaultValue: 'SEEKER' }
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};