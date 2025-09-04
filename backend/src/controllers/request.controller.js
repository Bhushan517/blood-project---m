const { success } = require('../config/response');
const service = require('../services/request.service');

async function create(req, res, next) { try { const r = await service.createRequest(req.user.id, req.body); res.status(201).json(success('Request created', r)); } catch (e) { next(e); } }
async function getById(req, res, next) { try { const r = await service.getById(req.params.id); res.json(success('Request fetched', r)); } catch (e) { next(e); } }
async function mine(req, res, next) { try { const list = await service.getMine(req.user.id); res.json(success('My requests', list)); } catch (e) { next(e); } }
async function updateStatus(req, res, next) { try { const r = await service.updateStatus(req.params.id, req.body.status); res.json(success('Status updated', r)); } catch (e) { next(e); } }

module.exports = { create, getById, mine, updateStatus };


