const btn = document.getElementById("btn");
const cityinput = document.getElementById("cityname");
const result = document.getElementById("result");

btn.addEventListener("click", () => {
  const city = cityinput.value.trim();

  if (!city) {
    result.textContent = "Please enter a city name.";
    return;
  }

  result.textContent = "Fetching weather...";

  fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
    .then((response) => response.json())
    .then((geoData) => {
      if (!geoData.results) {
        result.textContent = "City not found.";
        return;
      }

      const lat = geoData.results[0].latitude;
      const lon = geoData.results[0].longitude;

      return fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,windspeed_10m`,
      );
    })
    .then((response) => response.json())
    .then((data) => {
      if (!data.current) {
        result.textContent = "Weather data not available.";
        return;
      }

      const temp = data.current.temperature_2m;
      const humidity = data.current.relative_humidity_2m;
      const feelslike = data.current.apparent_temperature;
      const wind = data.current.windspeed_10m;

      result.innerHTML = `
     Temperature: ${temp}°C <br>
     Feels Like: ${feelslike}°C <br>
     Humidity: ${humidity}% <br>
     Wind Speed: ${wind} km/h
  `;
    });
});
