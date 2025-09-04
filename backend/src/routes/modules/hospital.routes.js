const express = require('express');
const ctrl = require('../../controllers/hospital.controller');
const { auth, allowRoles } = require('../../middlewares/auth');

const router = express.Router();

router.get('/near', ctrl.nearby);
router.post('/', auth(), allowRoles('ADMIN'), ctrl.create);
router.put('/:id', auth(), allowRoles('ADMIN'), ctrl.update);
router.delete('/:id', auth(), allowRoles('ADMIN'), ctrl.remove);

module.exports = router;


