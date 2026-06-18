const Booking = require('../models/Booking');
const Property = require('../models/Property');

const createBooking = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { propertyId, bookingDate } = req.body;
    const property = await Property.findById(propertyId);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    const booking = await Booking.create({ 
      userId, 
      propertyId, 
      bookingDate,
      paymentAmount: property.price,
      paymentStatus: 'pending'
    });
    res.status(201).json(booking);
  } catch (err) { next(err); }
};

const listBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find().populate('userId','name email').populate('propertyId','title price ownerId');
    res.json(bookings);
  } catch (err) { next(err); }
};

const myBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id }).populate('propertyId','title price ownerId');
    res.json(bookings);
  } catch (err) { next(err); }
};

const updateBookingStatus = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('propertyId','ownerId title');
    if (!booking) return res.status(404).json({ message: 'Not found' });

    const isPropertyOwner = booking.propertyId?.ownerId?.equals(req.user._id);
    const isAdmin = req.user.role === 'admin';
    if (!isPropertyOwner && !isAdmin) return res.status(403).json({ message: 'Forbidden' });

    booking.bookingStatus = req.body.status;
    await booking.save();
    res.json(booking);
  } catch (err) { next(err); }
};

const deleteBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Not found' });
    if (!booking.userId.equals(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    await booking.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};

const payBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    if (!booking.userId.equals(req.user._id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    if (booking.paymentStatus === 'paid') {
      return res.status(400).json({ message: 'Booking is already paid' });
    }

    const { paymentMethod } = req.body;
    booking.paymentStatus = 'paid';
    booking.paymentMethod = paymentMethod;
    booking.bookingStatus = 'confirmed';
    booking.paymentTxnId = `TXN-${Math.random().toString(36).substring(2, 11).toUpperCase()}`;

    await booking.save();
    res.json(booking);
  } catch (err) { next(err); }
};

module.exports = { createBooking, listBookings, myBookings, updateBookingStatus, deleteBooking, payBooking };
