const express = require('express');
const authRoutes = require('./modules/auth.routes');
const donorRoutes = require('./modules/donor.routes');
const requestRoutes = require('./modules/request.routes');
const hospitalRoutes = require('./modules/hospital.routes');
const donationRoutes = require('./modules/donation.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/donors', donorRoutes);
router.use('/requests', requestRoutes);
router.use('/hospitals', hospitalRoutes);
router.use('/donations', donationRoutes);

module.exports = router;


