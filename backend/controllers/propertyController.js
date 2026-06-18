const Property = require('../models/Property');
const Booking = require('../models/Booking');

const listProperties = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, location, minPrice, maxPrice, propertyType, sort } = req.query;
    const baseQuery = [];

    // Always show approved properties to everyone.
    baseQuery.push({ status: 'approved' });

    // If authenticated, also include properties owned by the current user.
    if (req.user) baseQuery.push({ ownerId: req.user._id });

    const query = { $or: baseQuery };
    if (location) query.location = new RegExp(location, 'i');
    if (propertyType) query.propertyType = propertyType;
    if (minPrice || maxPrice) query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);

    const skip = (Number(page) - 1) * Number(limit);
    let cursor = Property.find(query).populate('ownerId', 'name email').skip(skip).limit(Number(limit));
    if (sort === 'price_asc') cursor = cursor.sort({ price: 1 });
    if (sort === 'price_desc') cursor = cursor.sort({ price: -1 });
    const results = await cursor.exec();
    
    // Attach booking status and payment information
    const propertiesWithBookingStatus = await Promise.all(results.map(async (prop) => {
      const bookings = await Booking.find({ propertyId: prop._id, bookingStatus: { $ne: 'cancelled' } });
      
      let bookingStatus = 'available';
      let activeBookingUserId = null;
      
      const paidBooking = bookings.find(b => b.paymentStatus === 'paid');
      if (paidBooking) {
        bookingStatus = 'paid';
        activeBookingUserId = paidBooking.userId;
      } else {
        const pendingBooking = bookings.find(b => b.paymentStatus === 'pending');
        if (pendingBooking) {
          bookingStatus = 'pending';
          activeBookingUserId = pendingBooking.userId;
        }
      }
      
      const propObj = prop.toJSON();
      propObj.bookingStatus = bookingStatus;
      propObj.activeBookingUserId = activeBookingUserId;
      return propObj;
    }));

    const total = await Property.countDocuments(query);
    res.json({ results: propertiesWithBookingStatus, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (err) { next(err); }
};

const getProperty = async (req, res, next) => {
  try {
    const prop = await Property.findById(req.params.id).populate('ownerId', 'name email');
    if (!prop) return res.status(404).json({ message: 'Property not found' });
    
    const bookings = await Booking.find({ propertyId: prop._id, bookingStatus: { $ne: 'cancelled' } });
    
    let bookingStatus = 'available';
    let activeBookingUserId = null;
    let pendingBookingObj = null;
    
    const paidBooking = bookings.find(b => b.paymentStatus === 'paid');
    if (paidBooking) {
      bookingStatus = 'paid';
      activeBookingUserId = paidBooking.userId;
    } else {
      const pendingBooking = bookings.find(b => b.paymentStatus === 'pending');
      if (pendingBooking) {
        bookingStatus = 'pending';
        activeBookingUserId = pendingBooking.userId;
        
        pendingBookingObj = pendingBooking.toJSON();
        // Populate propertyId fields needed by CheckoutModal
        pendingBookingObj.propertyId = {
          _id: prop._id,
          title: prop.title,
          price: prop.price
        };
      }
    }
    
    const propObj = prop.toJSON();
    propObj.bookingStatus = bookingStatus;
    propObj.activeBookingUserId = activeBookingUserId;
    if (pendingBookingObj) {
      propObj.pendingBooking = pendingBookingObj;
    }
    
    res.json(propObj);
  } catch (err) { next(err); }
};

const createProperty = async (req, res, next) => {
  try {
    const ownerId = req.user._id;
    const data = { ...req.body, ownerId };
    const prop = await Property.create(data);
    res.status(201).json(prop);
  } catch (err) { next(err); }
};

const updateProperty = async (req, res, next) => {
  try {
    const prop = await Property.findById(req.params.id);
    if (!prop) return res.status(404).json({ message: 'Property not found' });
    if (!prop.ownerId.equals(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    Object.assign(prop, req.body);
    await prop.save();
    res.json(prop);
  } catch (err) { next(err); }
};

const deleteProperty = async (req, res, next) => {
  try {
    const prop = await Property.findById(req.params.id);
    if (!prop) return res.status(404).json({ message: 'Property not found' });
    if (!prop.ownerId.equals(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    await prop.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};

const getMyProperties = async (req, res, next) => {
  try {
    const ownerId = req.user._id;
    const props = await Property.find({ ownerId }).sort({ createdAt: -1 });
    res.json(props);
  } catch (err) { next(err); }
};

module.exports = { listProperties, getProperty, createProperty, updateProperty, deleteProperty, getMyProperties };
