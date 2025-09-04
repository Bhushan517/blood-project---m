'use strict';
const bcrypt = require('bcrypt');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const now = new Date();
    const adminPass = await bcrypt.hash('admin123', 10);
    const donorPass = await bcrypt.hash('donor123', 10);
    const seekerPass = await bcrypt.hash('seeker123', 10);

    const [adminId, donorUserId, seekerUserId] = [1, 2, 3];
    await queryInterface.bulkInsert('Users', [
      { id: adminId, name: 'Admin', email: 'admin@example.com', phone: '9999999999', password: adminPass, role: 'ADMIN', createdAt: now, updatedAt: now },
      { id: donorUserId, name: 'John Donor', email: 'donor@example.com', phone: '8888888888', password: donorPass, role: 'DONOR', createdAt: now, updatedAt: now },
      { id: seekerUserId, name: 'Sara Seeker', email: 'seeker@example.com', phone: '7777777777', password: seekerPass, role: 'SEEKER', createdAt: now, updatedAt: now },
    ], {});

    await queryInterface.bulkInsert('Donors', [
      { id: 1, userId: donorUserId, bloodGroup: 'A+', latitude: 18.5204, longitude: 73.8567, availability: true, lastDonationDate: now, createdAt: now, updatedAt: now },
    ], {});

    await queryInterface.bulkInsert('Hospitals', [
      { id: 1, name: 'City Hospital', address: 'Pune', contact: '020-123456', latitude: 18.5204, longitude: 73.8567, bedAvailability: 10, bloodAvailability: JSON.stringify({ 'A+': 5, 'O+': 3 }), createdAt: now, updatedAt: now },
      { id: 2, name: 'General Hospital', address: 'Pune', contact: '020-987654', latitude: 18.5304, longitude: 73.8667, bedAvailability: 4, bloodAvailability: JSON.stringify({ 'B+': 2 }), createdAt: now, updatedAt: now },
    ], {});

    await queryInterface.bulkInsert('BloodRequests', [
      { id: 1, requesterId: seekerUserId, patientName: 'Patient One', bloodGroup: 'A+', units: 2, hospitalId: 1, status: 'PENDING', createdAt: now, updatedAt: now },
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Donations', null, {});
    await queryInterface.bulkDelete('BloodRequests', null, {});
    await queryInterface.bulkDelete('Hospitals', null, {});
    await queryInterface.bulkDelete('Donors', null, {});
    await queryInterface.bulkDelete('Users', null, {});
  }
};


