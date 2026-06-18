const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');
const Property = require('../models/Property');
const Booking = require('../models/Booking');

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/househunt';

const sampleProperties = (ownerId) => ([
  {
    title: '2BHK Apartment in Downtown',
    description: 'Bright 2 bedroom apartment with city view, close to public transport and shopping centers.',
    location: 'Downtown',
    price: 45000,
    propertyType: '2BHK',
    bedrooms: 2,
    bathrooms: 1,
    imageUrl: '/images/rooms/livingroom.png',
    roomImages: {
      'Living Room': ['/images/rooms/livingroom.png'],
      'Bedroom': ['/images/rooms/bedroom.png'],
      'Kitchen': ['/images/rooms/kitchen.png'],
      'Bathroom': ['/images/rooms/bathroom.png'],
      'Balcony': ['/images/rooms/balcony.png']
    },
    ownerContact: '+91-98765-43210',
    ownerId,
    status: 'approved'
  },
  {
    title: '3BHK Spacious House with Garden',
    description: 'Family-friendly 3 bedroom home with large backyard, parking and modern amenities.',
    location: 'Suburbia',
    price: 65000,
    propertyType: '3BHK',
    bedrooms: 3,
    bathrooms: 2,
    imageUrl: '/images/rooms/garden_1781708493915.png',
    roomImages: {
      'Living Room': ['/images/rooms/livingroom.png'],
      'Bedroom': ['/images/rooms/bedroom.png'],
      'Kitchen': ['/images/rooms/kitchen.png'],
      'Bathroom': ['/images/rooms/bathroom.png'],
      'Exterior': ['/images/rooms/garden_1781708493915.png']
    },
    ownerContact: '+91-98765-43211',
    ownerId,
    status: 'approved'
  },
  {
    title: '1BHK Studio near University',
    description: 'Compact 1 bedroom studio ideal for students, located near university and bus stop.',
    location: 'University District',
    price: 25000,
    propertyType: '1BHK',
    bedrooms: 1,
    bathrooms: 1,
    imageUrl: '/images/rooms/bedroom.png',
    roomImages: {
      'Living Room': ['/images/rooms/livingroom.png'],
      'Bedroom': ['/images/rooms/bedroom.png'],
      'Kitchen': ['/images/rooms/kitchen.png'],
      'Bathroom': ['/images/rooms/bathroom.png']
    },
    ownerContact: '+91-98765-43212',
    ownerId,
    status: 'approved'
  },
  {
    title: '2BHK Modern Flat with Balcony',
    description: 'Recently renovated 2 bedroom flat with open kitchen, balcony overlooking park.',
    location: 'Tech Park',
    price: 50000,
    propertyType: '2BHK',
    bedrooms: 2,
    bathrooms: 2,
    imageUrl: '/images/rooms/pool_1781708510961.png',
    roomImages: {
      'Living Room': ['/images/rooms/livingroom.png'],
      'Bedroom': ['/images/rooms/bedroom.png'],
      'Kitchen': ['/images/rooms/kitchen.png'],
      'Bathroom': ['/images/rooms/bathroom.png'],
      'Exterior': ['/images/rooms/pool_1781708510961.png']
    },
    ownerContact: '+91-98765-43213',
    ownerId,
    status: 'pending'
  },
  {
    title: '4BHK Luxury Villa with Pool',
    description: 'Premium 4 bedroom villa with swimming pool, home gym, and landscaped garden.',
    location: 'Elite Enclave',
    price: 120000,
    propertyType: '4BHK',
    bedrooms: 4,
    bathrooms: 3,
    imageUrl: 'https://images.unsplash.com/photo-1570129477492-45f003313e78?auto=format&fit=crop&w=1000&q=80',
    roomImages: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540932504a5f48db7f5b23e41cdcd81?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1578500494198-246f612d03b3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1550321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=80'
    ],
    ownerContact: '+91-98765-43214',
    ownerId,
    status: 'approved'
  },
  {
    title: '3BHK Cozy Family Apartment',
    description: 'Well-maintained 3 bedroom apartment in quiet residential area, excellent maintenance.',
    location: 'Green Valley',
    price: 55000,
    propertyType: '3BHK',
    bedrooms: 3,
    bathrooms: 2,
    imageUrl: '/images/rooms/exterior.png',
    roomImages: {
      'Living Room': ['/images/rooms/livingroom.png'],
      'Bedroom': ['/images/rooms/bedroom.png'],
      'Kitchen': ['/images/rooms/kitchen.png'],
      'Bathroom': ['/images/rooms/bathroom.png']
    },
    ownerContact: '+91-98765-43215',
    ownerId,
    status: 'approved'
  }
]);

const run = async () => {
  await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to MongoDB for seeding');

  // Ensure admin exists
  let admin = await User.findOne({ email: 'admin@househunt.local' });
  if (!admin) {
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash('Password123!', salt);
    admin = await User.create({ name: 'Admin', email: 'admin@househunt.local', password: hashed, role: 'admin' });
    console.log('Admin created');
  }

  // Create sample regular users
  const users = [];
  const sampleUsers = [
    { name: 'Alice', email: 'alice@example.com', password: 'Password1' },
    { name: 'Bob', email: 'bob@example.com', password: 'Password1' }
  ];

  for (const u of sampleUsers) {
    let ex = await User.findOne({ email: u.email });
    if (!ex) {
      const salt = await bcrypt.genSalt(10);
      const hashed = await bcrypt.hash(u.password, salt);
      ex = await User.create({ name: u.name, email: u.email, password: hashed });
      console.log('Created user', u.email);
    }
    users.push(ex);
  }

  // Create properties owned by admin
  const existingProps = await Property.countDocuments();
  if (existingProps === 0) {
    const props = sampleProperties(admin._id);
    for (const p of props) {
      await Property.create(p);
      console.log('Property seeded:', p.title);
    }
  } else {
    // Delete all existing properties and create new ones
    await Property.deleteMany({});
    console.log('Deleted existing properties');
    const props = sampleProperties(admin._id);
    for (const p of props) {
      await Property.create(p);
      console.log('Property seeded:', p.title);
    }
  }

  // Create sample bookings for first approved property
  const prop = await Property.findOne({ status: 'approved' });
  if (prop) {
    const existingBookings = await Booking.countDocuments();
    if (existingBookings === 0) {
      await Booking.create({ userId: users[0]._id, propertyId: prop._id, bookingDate: new Date(), bookingStatus: 'confirmed' });
      await Booking.create({ userId: users[1]._id, propertyId: prop._id, bookingDate: new Date(), bookingStatus: 'pending' });
      console.log('Bookings seeded');
    } else {
      console.log('Bookings already exist, skipping booking seeding');
    }
  }

  console.log('Seeding complete');
  process.exit(0);
};

run().catch(err => { console.error(err); process.exit(1); });
