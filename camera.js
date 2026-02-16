const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const photo = document.getElementById("photo");
const snap = document.getElementById("snap");

// Access the camera
navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => {
    video.srcObject = stream;
  })
  .catch(err => {
    console.error("Error accessing camera: ", err);
  });

// Capture photo and send for soil analysis & crop recommendation
snap.addEventListener("click", () => {
  canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
  const dataURL = canvas.toDataURL('image/png');
  photo.src = dataURL;

  // Send image to backend for soil analysis
  fetch("http://localhost:5000/api/soil/analyze", {
    method: "POST",
    body: JSON.stringify({ image: dataURL }),
    headers: { "Content-Type": "application/json" }
  })
  .then(res => res.json())
  .then(soilData => {
    alert("Soil Analysis: " + soilData.result);

    // Prompt for crop recommendation after analysis
    const soilType = soilData.soilType || "Sandy";
    const region = prompt("Enter your region for crop recommendation:");
    const previousCrop = prompt("Enter your previous crop grown:");
    const budget = prompt("Enter your budget:");

    fetch("http://localhost:5000/api/crop/recommend", {
      method: "POST",
      body: JSON.stringify({ soilType, region, previousCrop, budget }),
      headers: { "Content-Type": "application/json" }
    })
    .then(res => res.json())
    .then(cropData => {
      document.getElementById("cropResult").innerText =
        "Recommended Crop: " + cropData.recommendedCrop;
    });
  })
  .catch(err => {
    alert("Error analyzing soil or recommending crop: " + err);
  });
});
