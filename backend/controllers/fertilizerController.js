const { selectFertilizer } = require('../services/fertilizerService');

exports.recommendFertilizer = (req, res) => {
  const { crop, soilNitrogen, soilPhosphorus, soilPotassium } = req.body;
  const fertilizer = selectFertilizer(crop, soilNitrogen, soilPhosphorus, soilPotassium);
  res.json({ recommendedFertilizer: fertilizer });
};

