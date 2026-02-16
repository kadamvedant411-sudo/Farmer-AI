// Logic for crop recommendation; expand with actual ML/model later

exports.selectCrop = (soilType, region, previousCrop, budget) => {
  // Example logic
  let crop = "Wheat";
  if (soilType === "Sandy") crop = "Groundnut";
  if (region === "Punjab") crop = "Rice";
  return crop;
};
