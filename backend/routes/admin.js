const express = require('express');
const router = express.Router();
const { getUsers, deleteUser, getAllProperties, approveProperty, rejectProperty, deleteProperty } = require('../controllers/adminController');
const { auth, admin } = require('../middleware/auth');

router.use(auth, admin);

router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);
router.get('/properties', getAllProperties);
router.put('/properties/:id/approve', approveProperty);
router.put('/properties/:id/reject', rejectProperty);
router.delete('/properties/:id', deleteProperty);

module.exports = router;
