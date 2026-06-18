const Joi = require('joi');

const emailRule = Joi.string().email({ tlds: { allow: false } });

const registerSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: emailRule.required(),
  password: Joi.string().min(6).required()
});

const loginSchema = Joi.object({
  email: emailRule.required(),
  password: Joi.string().required()
});

const propertySchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().allow('', null),
  location: Joi.string().required(),
  price: Joi.number().positive().required(),
  propertyType: Joi.string().allow('', null),
  bedrooms: Joi.number().integer().min(0).allow(null),
  bathrooms: Joi.number().integer().min(0).allow(null),
  imageUrl: Joi.string().uri().allow('', null),
  roomImages: Joi.array().items(Joi.string().uri()).allow(null),
  ownerContact: Joi.string().allow('', null)
});

const reviewSchema = Joi.object({
  propertyId: Joi.string().required(),
  rating: Joi.number().integer().min(1).max(5).required(),
  comment: Joi.string().max(1000).allow('', null)
});

const bookingSchema = Joi.object({
  propertyId: Joi.string().required(),
  bookingDate: Joi.date().required()
});

const bookingStatusSchema = Joi.object({
  status: Joi.string().valid('pending', 'confirmed', 'cancelled').required()
});

const paySchema = Joi.object({
  paymentMethod: Joi.string().valid('card', 'netbanking', 'upi', 'wallet').required(),
  cardHolder: Joi.string().when('paymentMethod', { is: 'card', then: Joi.string().required(), otherwise: Joi.optional().allow('', null) }),
  cardNumber: Joi.string().when('paymentMethod', { is: 'card', then: Joi.string().min(16).max(19).required(), otherwise: Joi.optional().allow('', null) }),
  expiry: Joi.string().when('paymentMethod', { is: 'card', then: Joi.string().required(), otherwise: Joi.optional().allow('', null) }),
  cvv: Joi.string().when('paymentMethod', { is: 'card', then: Joi.string().length(3).required(), otherwise: Joi.optional().allow('', null) }),
  upiId: Joi.string().when('paymentMethod', { is: 'upi', then: Joi.string().required(), otherwise: Joi.optional().allow('', null) }),
  bankName: Joi.string().when('paymentMethod', { is: 'netbanking', then: Joi.string().required(), otherwise: Joi.optional().allow('', null) }),
  walletName: Joi.string().when('paymentMethod', { is: 'wallet', then: Joi.string().required(), otherwise: Joi.optional().allow('', null) })
});

module.exports = { registerSchema, loginSchema, propertySchema, bookingSchema, reviewSchema, bookingStatusSchema, paySchema };
