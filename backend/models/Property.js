const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  location: { type: String, index: true },
  price: { type: Number, required: true, index: true },
  propertyType: { type: String },
  bedrooms: { type: Number },
  bathrooms: { type: Number },
  imageUrl: { type: String },
  roomImages: [{ type: String }],
  ownerContact: { type: String },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending','approved','rejected'], default: 'pending', index: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Property', propertySchema);
