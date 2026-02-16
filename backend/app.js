const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import your route files here!
const weatherRoutes = require('./routes/weatherRoutes');
const cropRoutes = require('./routes/cropRoutes');
const fertilizerRoutes = require('./routes/fertilizerRoutes');
const regionRecommendations = require('./routes/regionRecommendations');
const soilRoutes = require('./routes/soilRoutes');



const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', regionRecommendations);

app.get('/', (req, res) => {
  res.send('Farmer Friend Backend API running');
});

// Mount your API routes here!
app.use('/api/weather', weatherRoutes);
app.use('/api/crop', cropRoutes);
app.use('/api/fertilizer', fertilizerRoutes);
app.use('/api/soil',soilRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});

