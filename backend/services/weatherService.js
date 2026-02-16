// Stub; link to an actual external API for weather in production

exports.getWeather = (region) => {
  return {
    region: region || "DefaultRegion",
    weather: "Sunny",
    temperature: 32,
    humidity: "45%"
  };
};
