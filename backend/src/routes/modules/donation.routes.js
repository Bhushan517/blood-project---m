const express = require('express');
const ctrl = require('../../controllers/donation.controller');
const { auth, allowRoles } = require('../../middlewares/auth');

const router = express.Router();

router.post('/', auth(), allowRoles('ADMIN', 'DONOR'), ctrl.create);
router.get('/mine', auth(), allowRoles('DONOR'), ctrl.mine);

module.exports = router;


