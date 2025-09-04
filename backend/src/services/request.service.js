const { BloodRequest, Hospital } = require('../database/models');

async function createRequest(requesterId, payload) {
  return BloodRequest.create({ ...payload, requesterId });
}

async function getById(id) { return BloodRequest.findByPk(id, { include: ['hospital'] }); }

async function getMine(requesterId) {
  return BloodRequest.findAll({ where: { requesterId }, order: [['createdAt', 'DESC']], include: ['hospital'] });
}

async function updateStatus(id, status) {
  await BloodRequest.update({ status }, { where: { id } });
  return getById(id);
}

module.exports = { createRequest, getById, getMine, updateStatus };


