const express = require('express');
const router = express.Router();
const { createBooking, listBookings, myBookings, deleteBooking, updateBookingStatus, payBooking } = require('../controllers/bookingController');
const { auth, admin } = require('../middleware/auth');
const { validate } = require('../middleware/validateRequest');
const { bookingSchema, bookingStatusSchema, paySchema } = require('../validation/schemas');

router.post('/', auth, validate(bookingSchema), createBooking);
router.get('/', auth, admin, listBookings);
router.get('/my', auth, myBookings);
router.patch('/:id/status', auth, validate(bookingStatusSchema), updateBookingStatus);
router.patch('/:id/pay', auth, validate(paySchema), payBooking);
router.delete('/:id', auth, deleteBooking);

module.exports = router;
