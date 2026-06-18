const express = require('express');
const router = express.Router();
const { listProperties, getProperty, createProperty, updateProperty, deleteProperty, getMyProperties } = require('../controllers/propertyController');
const { auth } = require('../middleware/auth');
const optionalAuth = require('../middleware/optionalAuth');
const { validate } = require('../middleware/validateRequest');
const { propertySchema } = require('../validation/schemas');

router.get('/', optionalAuth, listProperties);
router.get('/my', auth, getMyProperties);
router.get('/:id', getProperty);
router.post('/', auth, validate(propertySchema), createProperty);
router.put('/:id', auth, validate(propertySchema), updateProperty);
router.delete('/:id', auth, deleteProperty);

module.exports = router;
