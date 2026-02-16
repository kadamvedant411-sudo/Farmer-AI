const { selectCrop } = require('../services/cropService');

exports.recommendCrop = (req, res) => {
  const { soilType, region, previousCrop, budget } = req.body;
  const crop = selectCrop(soilType, region, previousCrop, budget);
  res.json({ recommendedCrop: crop });
};

