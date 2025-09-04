const { Donation, Donor, BloodRequest } = require('../database/models');

async function recordDonation({ donorId, requestId, date }) {
  return Donation.create({ donorId, requestId, date });
}

async function myDonations(userId) {
  const donor = await Donor.findOne({ where: { userId } });
  if (!donor) return [];
  return Donation.findAll({ where: { donorId: donor.id }, include: ['request'], order: [['date', 'DESC']] });
}

module.exports = { recordDonation, myDonations };


