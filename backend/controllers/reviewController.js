const Review = require('../models/Review');
const Property = require('../models/Property');

const addReview = async (req, res, next) => {
  try {
    const { propertyId, rating, comment } = req.body;
    const prop = await Property.findById(propertyId);
    if (!prop) return res.status(404).json({ message: 'Property not found' });

    const existing = await Review.findOne({ propertyId, userId: req.user._id });
    if (existing) return res.status(400).json({ message: 'You have already reviewed this property' });

    const review = await Review.create({ propertyId, userId: req.user._id, rating, comment });
    res.status(201).json(review);
  } catch (err) { next(err); }
};

const getReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ propertyId: req.params.propertyId })
      .populate('userId', 'name');
    res.json(reviews);
  } catch (err) { next(err); }
};

module.exports = { addReview, getReviews };