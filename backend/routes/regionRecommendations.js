const express = require('express');
const router = express.Router();

const regions = [
  { name: "Marathwada", soilType: "Sandy", rainfall: "Low" },
  { name: "Vidarbha", soilType: "Clay", rainfall: "Medium" },
  { name: "Konkan", soilType: "Loamy", rainfall: "High" },
  { name: "Western Maharashtra", soilType: "Black", rainfall: "Medium" }
];

function recommendCrop(rainfall) {
  if (rainfall === "Low") return "Millet";
  if (rainfall === "Medium") return "Wheat";
  if (rainfall === "High") return "Rice";
  return "Mixed Crop";
}

function recommendFertilizer(soilType) {
  if (soilType === "Sandy") return "Nitrogen-rich";
  if (soilType === "Clay") return "Phosphorus-rich";
  if (soilType === "Black") return "Balanced NPK";
  return "General Fertilizer";
}

// API endpoint to get recommendations for all regions
router.get('/region-recommendations', (req, res) => {
  const recommendations = regions.map(region => ({
    region: region.name,
    crop: recommendCrop(region.rainfall),
    fertilizer: recommendFertilizer(region.soilType)
  }));
  res.json(recommendations);
});

module.exports = router;
