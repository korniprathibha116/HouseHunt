const User = require('../models/User');
const Property = require('../models/Property');

const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) { next(err); }
};

const deleteUser = async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};

const getAllProperties = async (req, res, next) => {
  try {
    const props = await Property.find().populate('ownerId','name email');
    res.json(props);
  } catch (err) { next(err); }
};

const approveProperty = async (req, res, next) => {
  try {
    const prop = await Property.findById(req.params.id);
    if (!prop) return res.status(404).json({ message: 'Not found' });
    prop.status = 'approved';
    await prop.save();
    res.json(prop);
  } catch (err) { next(err); }
};

const rejectProperty = async (req, res, next) => {
  try {
    const prop = await Property.findById(req.params.id);
    if (!prop) return res.status(404).json({ message: 'Not found' });
    prop.status = 'rejected';
    await prop.save();
    res.json(prop);
  } catch (err) { next(err); }
};

const deleteProperty = async (req, res, next) => {
  try {
    await Property.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};

module.exports = { getUsers, deleteUser, getAllProperties, approveProperty, rejectProperty, deleteProperty };
