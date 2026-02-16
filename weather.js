// =====================================
// WEATHER FETCH CORE FUNCTION
// =====================================

async function fetchWeather(city) {

  const apiKey = "71d7a334c962e3bb16349716745daf0c"; // 🔑 put real key here
  const formattedCity = city + ",IN"; // force India search

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(formattedCity)}&appid=${apiKey}&units=metric`;


  try {

    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    return await response.json();

  } catch (error) {
    console.error("Weather fetch failed:", error);
    return null;
  }
}


// =====================================
// WEATHER PAGE — CITY SEARCH
// =====================================

const weatherBtn = document.getElementById("getWeatherBtn");

if (weatherBtn) {

  weatherBtn.addEventListener("click", async () => {

    const city = document.getElementById("cityInput").value.trim();
    const resultDiv = document.getElementById("weatherResult");

    if (!city) {
      resultDiv.textContent = "Please enter a city.";
      return;
    }

    resultDiv.textContent = "Loading weather...";

    const data = await fetchWeather(city);

    if (!data) {
      resultDiv.textContent = "City not found.";
      return;
    }

    resultDiv.innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p>Temperature: ${data.main.temp} °C</p>
      <p>Humidity: ${data.main.humidity}%</p>
      <p>Condition: ${data.weather[0].description}</p>
    `;

    if (data.weather[0].main.toLowerCase().includes("rain")) {
      alert("⚠ Rain expected — avoid fertilizer spraying!");
    }

  });
}


// =====================================
// DASHBOARD LIVE WEATHER
// =====================================

async function loadDashboardWeather() {

  const tempEl = document.getElementById("weatherTemp");
  if (!tempEl) return;

  tempEl.textContent = "Loading weather...";

  const city = "Mumbai"; // demo city

  const data = await fetchWeather(city);

  if (!data) {
    tempEl.textContent = "Weather unavailable";
    return;
  }

  document.getElementById("weatherTemp").textContent =
    "Temperature: " + data.main.temp + "°C";

  document.getElementById("weatherHumidity").textContent =
    "Humidity: " + data.main.humidity + "%";

  const conditionEl = document.getElementById("weatherRain");

  conditionEl.textContent =
    "Condition: " + data.weather[0].description;

  if (data.weather[0].main.toLowerCase().includes("rain")) {
    conditionEl.style.color = "red";
    conditionEl.textContent += " ⚠ Delay fertilizer!";
  }

}


// =====================================
// SOIL HEALTH SCORE (STEP 3)
// =====================================

function soilScore(n, p, ph) {

  let score = 100;

  if (n < 40) score -= 20;
  if (p < 30) score -= 15;
  if (ph < 6 || ph > 7.5) score -= 25;

  return score;
}

function updateSoilDashboard() {

  const soilEl = document.getElementById("soilScore");
  if (!soilEl) return;

  const score = soilScore(45, 32, 6.2);

  soilEl.textContent =
    "Soil Health Score: " + score + "/100";
}


// =====================================
// AI FERTILIZER PREDICTION (STEP 5)
// =====================================

function simulateFertilizerAI() {

  const fert = document.getElementById("fertilizerOutput");
  const reason = document.getElementById("aiReason");

  if (!fert || !reason) return;

  fert.textContent = "Analyzing soil...";

  setTimeout(() => {

    fert.textContent = "Recommended: NPK 20-10-10";

    reason.textContent =
      "Nitrogen slightly low → balanced fertilizer improves yield.";

  }, 2000);
}


// =====================================
// INIT DASHBOARD
// =====================================

loadDashboardWeather();
updateSoilDashboard();
simulateFertilizerAI();

// auto-refresh weather every 5 minutes
setInterval(loadDashboardWeather, 300000);


