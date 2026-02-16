const { getWeather } = require('../services/weatherService');

exports.getWeather = (req, res) => {
  const { region } = req.query;
  const weatherData = getWeather(region);
  res.json(weatherData);
};

