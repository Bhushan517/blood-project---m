const { literal } = require('sequelize');
const { Hospital } = require('../database/models');

async function createHospital(payload) {
  return Hospital.create(payload);
}

async function updateHospital(id, payload) {
  await Hospital.update(payload, { where: { id } });
  return Hospital.findByPk(id);
}

async function deleteHospital(id) {
  return Hospital.destroy({ where: { id } });
}

async function nearbyHospitals({ lat, lon, radiusKm = 10 }) {
  const distanceExpr = `(
    6371 * acos(
      least(1, cos(radians(${lat})) * cos(radians(latitude)) * cos(radians(longitude) - radians(${lon})) + sin(radians(${lat})) * sin(radians(latitude)))
    )
  )`;
  return Hospital.findAll({
    attributes: { include: [[literal(distanceExpr), 'distanceKm']] },
    having: literal(`distanceKm <= ${Number(radiusKm)}`),
    order: literal('distanceKm ASC'),
  });
}

module.exports = { createHospital, updateHospital, deleteHospital, nearbyHospitals };


