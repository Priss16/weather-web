const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const weatherInfo = document.getElementById("weather-info");
const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const themeBtn = document.getElementById("theme-toggle");
const weatherIcon = document.getElementById("weather-icon");

async function getWeather(city) {
  try {
    const url = `https://wttr.in/${city}?format=j1`;
    const response = await fetch(url);

    if (!response.ok) {
      alert("City not found!");
      return;
    }

    const data = await response.json();
    const current = data.current_condition[0];
    const condition = current.weatherDesc[0].value;
    let icon = "🌍";
    if (/sun/i.test(condition)) icon = "☀️";
    else if (/cloud/i.test(condition)) icon = "☁️";
    else if (/rain/i.test(condition)) icon = "🌧️";
    else if (/thunder/i.test(condition)) icon = "⛈️";
    else if (/snow/i.test(condition)) icon = "❄️";
    else if (/mist|fog/i.test(condition)) icon = "🌫️";

    cityName.textContent = city;
    weatherIcon.textContent = icon; 
    temperature.textContent = `🌡️ Temperature: ${current.temp_C}°C`;
    description.textContent = `☁️ Condition: ${condition}`;
    humidity.textContent = `💧 Humidity: ${current.humidity}%`;
    wind.textContent = `💨 Wind Speed: ${current.windspeedKmph} km/h`;

    weatherInfo.classList.remove("hidden");
  } catch (error) {
    alert("Error fetching weather data!");
  }
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
    cityInput.value = "";
  }
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
});