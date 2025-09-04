const { success } = require('../config/response');
const service = require('../services/donation.service');

async function create(req, res, next) { try { const d = await service.recordDonation(req.body); res.status(201).json(success('Donation recorded', d)); } catch (e) { next(e); } }
async function mine(req, res, next) { try { const list = await service.myDonations(req.user.id); res.json(success('My donations', list)); } catch (e) { next(e); } }

module.exports = { create, mine };


