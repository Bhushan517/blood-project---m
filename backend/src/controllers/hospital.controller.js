const { success } = require('../config/response');
const service = require('../services/hospital.service');

async function create(req, res, next) {
  try { const h = await service.createHospital(req.body); res.status(201).json(success('Hospital created', h)); } catch (e) { next(e); }
}
async function update(req, res, next) {
  try { const h = await service.updateHospital(req.params.id, req.body); res.json(success('Hospital updated', h)); } catch (e) { next(e); }
}
async function remove(req, res, next) {
  try { await service.deleteHospital(req.params.id); res.json(success('Hospital deleted', null)); } catch (e) { next(e); }
}
async function nearby(req, res, next) {
  try { const { lat, lon, radius } = req.query; const list = await service.nearbyHospitals({ lat, lon, radiusKm: radius }); res.json(success('Hospitals fetched', list)); } catch (e) { next(e); }
}

module.exports = { create, update, remove, nearby };


