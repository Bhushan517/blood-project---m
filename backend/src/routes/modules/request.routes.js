const express = require('express');
const ctrl = require('../../controllers/request.controller');
const { auth, allowRoles } = require('../../middlewares/auth');

const router = express.Router();

router.post('/', auth(), allowRoles('SEEKER', 'ADMIN'), ctrl.create);
router.get('/:id', auth(false), ctrl.getById);
router.get('/mine', auth(), allowRoles('SEEKER'), ctrl.mine);
router.put('/:id/status', auth(), allowRoles('ADMIN'), ctrl.updateStatus);

module.exports = router;


