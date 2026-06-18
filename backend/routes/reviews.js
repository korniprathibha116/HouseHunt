const express = require('express');
const router = express.Router();
const { addReview, getReviews } = require('../controllers/reviewController');
const { auth } = require('../middleware/auth');
const { validate } = require('../middleware/validateRequest');
const { reviewSchema } = require('../validation/schemas');

router.post('/', auth, validate(reviewSchema), addReview);
router.get('/:propertyId', getReviews);

module.exports = router;
