// Logic for fertilizer recommendation

exports.selectFertilizer = (crop, soilNitrogen, soilPhosphorus, soilPotassium) => {
  let fertilizer = "NPK 20-20-20";
  if (crop === "Rice") fertilizer = "Urea";
  if (soilNitrogen < 10) fertilizer = "DAP";
  return fertilizer;
};
