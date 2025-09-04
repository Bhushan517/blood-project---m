const { success } = require('../config/response');
const service = require('../services/donor.service');

async function register(req, res, next) {
  try {
    const donor = await service.registerDonor(req.user.id, req.body);
    res.status(201).json(success('Donor registered', donor));
  } catch (e) { next(e); }
}

async function search(req, res, next) {
  try {
    const { bloodGroup, lat, lon, radius } = req.query;
    const donors = await service.searchDonors({ bloodGroup, lat, lon, radiusKm: radius });
    res.json(success('Donors fetched', donors));
  } catch (e) { next(e); }
}

async function availability(req, res, next) {
  try {
    const { id } = req.params;
    const { availability } = req.body;
    const donor = await service.toggleAvailability(id, availability);
    res.json(success('Availability updated', donor));
  } catch (e) { next(e); }
}

async function getById(req, res, next) {
  try {
    const donor = await service.getDonorById(req.params.id);
    res.json(success('Donor fetched', donor));
  } catch (e) { next(e); }
}

async function update(req, res, next) {
  try {
    const donor = await service.updateDonor(req.params.id, req.body);
    res.json(success('Donor updated', donor));
  } catch (e) { next(e); }
}

module.exports = { register, search, availability, getById, update };


