require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Station = require('./models/Station');
const User = require('./models/User');

const stations = [
  {
    name: 'Connaught Place EV Hub',
    address: 'Block A, Connaught Place, New Delhi - 110001',
    location: { type: 'Point', coordinates: [77.2197, 28.6315] },
    totalPoints: 12, availablePoints: 8,
    chargerType: ['CCS2', 'Type 2 AC'],
    pricePerKwh: 12, rating: 4.5, totalRatings: 34,
    amenities: ['WiFi', 'Café', 'Parking', 'Restrooms'],
    operatingHours: { is24x7: true }
  },
  {
    name: 'Dwarka Sector 21 Charge Point',
    address: 'Near Metro Station, Sector 21, Dwarka, New Delhi - 110077',
    location: { type: 'Point', coordinates: [77.0587, 28.5519] },
    totalPoints: 8, availablePoints: 3,
    chargerType: ['Bharat DC', 'Bharat AC'],
    pricePerKwh: 9, rating: 4.1, totalRatings: 21,
    amenities: ['Parking', 'Security'],
    operatingHours: { open: '06:00', close: '22:00' }
  },
  {
    name: 'Saket Select City EV Station',
    address: 'Select Citywalk Mall, Saket, New Delhi - 110017',
    location: { type: 'Point', coordinates: [77.2167, 28.5244] },
    totalPoints: 16, availablePoints: 11,
    chargerType: ['CCS2', 'CHAdeMO', 'Type 2 AC'],
    pricePerKwh: 14, rating: 4.7, totalRatings: 58,
    amenities: ['Mall Access', 'WiFi', 'Café', 'Parking', 'Restrooms'],
    operatingHours: { open: '10:00', close: '22:00' }
  },
  {
    name: 'Lajpat Nagar Fast Charger',
    address: 'Central Market, Lajpat Nagar II, New Delhi - 110024',
    location: { type: 'Point', coordinates: [77.2431, 28.5677] },
    totalPoints: 6, availablePoints: 0,
    chargerType: ['CCS2', 'Bharat DC'],
    pricePerKwh: 11, rating: 3.8, totalRatings: 16,
    amenities: ['Parking'],
    operatingHours: { open: '08:00', close: '21:00' }
  },
  {
    name: 'Rohini Sector 10 Green Charge',
    address: 'Near Community Centre, Sector 10, Rohini, New Delhi - 110085',
    location: { type: 'Point', coordinates: [77.1025, 28.7167] },
    totalPoints: 10, availablePoints: 7,
    chargerType: ['Type 2 AC', 'Bharat AC'],
    pricePerKwh: 10, rating: 4.3, totalRatings: 29,
    amenities: ['Parking', 'Security', 'Restrooms'],
    operatingHours: { is24x7: true }
  },
  {
    name: 'Vasant Kunj EV Park',
    address: 'Ambience Mall Parking, Vasant Kunj, New Delhi - 110070',
    location: { type: 'Point', coordinates: [77.1567, 28.5214] },
    totalPoints: 20, availablePoints: 14,
    chargerType: ['CCS2', 'CHAdeMO', 'Type 2 AC', 'Bharat DC'],
    pricePerKwh: 13, rating: 4.6, totalRatings: 72,
    amenities: ['Mall Access', 'WiFi', 'Café', 'Parking', 'Restrooms', 'Lounge'],
    operatingHours: { open: '10:00', close: '23:00' }
  },
  {
    name: 'Nehru Place Tech Park Charger',
    address: 'Outer Ring Road, Nehru Place, New Delhi - 110019',
    location: { type: 'Point', coordinates: [77.2513, 28.5491] },
    totalPoints: 8, availablePoints: 5,
    chargerType: ['CCS2', 'Type 2 AC'],
    pricePerKwh: 12, rating: 4.2, totalRatings: 38,
    amenities: ['WiFi', 'Parking', 'Security'],
    operatingHours: { open: '07:00', close: '22:00' }
  },
  {
    name: 'Pitampura Metro EV Point',
    address: 'Opposite Metro Station, Pitampura, New Delhi - 110034',
    location: { type: 'Point', coordinates: [77.1317, 28.7010] },
    totalPoints: 6, availablePoints: 4,
    chargerType: ['Bharat DC', 'Bharat AC'],
    pricePerKwh: 9, rating: 4.0, totalRatings: 12,
    amenities: ['Parking'],
    operatingHours: { is24x7: true }
  }
];

const seedDB = async () => {
  await connectDB();
  try {
    await Station.deleteMany({});
    await Station.insertMany(stations);
    console.log(`✅ Seeded ${stations.length} stations`);

    // Create admin user
    await User.deleteOne({ email: 'admin@delhiev.com' }); // remove old admin
    const existing = await User.findOne({ email: 'shashankh056@gmail.com' });
    if (!existing) {
      await User.create({
        name: 'Shashank',
        email: 'shashankh056@gmail.com',
        password: '8310392745',
        role: 'admin'
      });
      console.log('✅ Admin user created: shashankh056@gmail.com / 8310392745');
    } else {
      await User.findOneAndUpdate(
        { email: 'shashankh056@gmail.com' },
        { role: 'admin', name: 'Shashank' }
      );
      console.log('✅ Admin role set for: shashankh056@gmail.com');
    }

    console.log('🌱 Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
};

seedDB();
