const express = require('express');
const ctrl = require('../../controllers/donor.controller');
const { auth, allowRoles } = require('../../middlewares/auth');

const router = express.Router();

router.post('/register', auth(), allowRoles('DONOR'), ctrl.register);
router.get('/search', ctrl.search);
router.put('/:id/availability', auth(), allowRoles('DONOR', 'ADMIN'), ctrl.availability);
router.get('/:id', ctrl.getById);
router.put('/:id', auth(), allowRoles('DONOR', 'ADMIN'), ctrl.update);

module.exports = router;


