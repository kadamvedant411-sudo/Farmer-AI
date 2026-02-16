const express = require('express');
const multer = require('multer');

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/analyze', upload.single('soilImage'), (req, res) => {

  if (!req.file) {
    return res.status(400).json({ error: "No image uploaded" });
  }

  // Demo AI logic
  const soilTypes = ["Loamy", "Clay", "Sandy"];
  const soil = soilTypes[Math.floor(Math.random() * soilTypes.length)];

  let fertilizer;

  if (soil === "Loamy") fertilizer = "NPK 20-10-10";
  if (soil === "Clay") fertilizer = "Urea + Compost";
  if (soil === "Sandy") fertilizer = "Organic + Potash";

  res.json({
    detectedSoil: soil,
    recommendation: fertilizer
  });

});

module.exports = router;
