const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth');
const propertyRoutes = require('./routes/properties');
const bookingRoutes = require('./routes/bookings');
const reviewRoutes = require('./routes/reviews');
const adminRoutes = require('./routes/admin');
const { errorHandler } = require('./middleware/errorHandler');
const requestLogger = require('./middleware/requestLogger');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
// structured request logging
app.use(requestLogger);
app.use(morgan('dev'));

connectDB();

app.get('/', (req, res) => res.send({ status: 'ok', message: 'HouseHunt API' }));

// health endpoint for container orchestration
app.get('/health', (req, res) => {
	const state = mongoose.connection.readyState; // 0 = disconnected, 1 = connected
	const healthy = state === 1;
	res.status(healthy ? 200 : 503).send({ status: healthy ? 'ok' : 'unhealthy', mongoState: state });
});

app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/admin', adminRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
