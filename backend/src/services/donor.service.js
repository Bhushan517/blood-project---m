const { Op, literal } = require('sequelize');
const { Donor, User, sequelize } = require('../database/models');

async function registerDonor(userId, payload) {
  const existing = await Donor.findOne({ where: { userId } });
  if (existing) throw Object.assign(new Error('Donor already registered'), { status: 400 });
  const donor = await Donor.create({ ...payload, userId });
  return donor;
}

async function getDonorById(id) {
  return Donor.findByPk(id, { include: [{ model: User, as: 'user', attributes: ['id', 'name', 'email', 'phone', 'role'] }] });
}

async function updateDonor(id, payload) {
  await Donor.update(payload, { where: { id } });
  return getDonorById(id);
}

async function toggleAvailability(id, availability) {
  await Donor.update({ availability }, { where: { id } });
  return getDonorById(id);
}

async function searchDonors({ bloodGroup, lat, lon, radiusKm = 10 }) {
  if (lat && lon) {
    const distanceExpr = `(
      6371 * acos(
        least(1, cos(radians(${lat})) * cos(radians(latitude)) * cos(radians(longitude) - radians(${lon})) + sin(radians(${lat})) * sin(radians(latitude)))
      )
    )`;
    const where = { availability: true };
    if (bloodGroup) where.bloodGroup = bloodGroup;
    const donors = await Donor.findAll({
      attributes: { include: [[literal(distanceExpr), 'distanceKm']] },
      where,
      having: literal(`distanceKm <= ${Number(radiusKm)}`),
      order: literal('distanceKm ASC'),
      include: [{ model: User, as: 'user', attributes: ['id', 'name', 'phone'] }],
    });
    return donors;
  }
  const where = { availability: true };
  if (bloodGroup) where.bloodGroup = bloodGroup;
  return Donor.findAll({ where, include: [{ model: User, as: 'user', attributes: ['id', 'name', 'phone'] }] });
}

module.exports = { registerDonor, getDonorById, updateDonor, toggleAvailability, searchDonors };


