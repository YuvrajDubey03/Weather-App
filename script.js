const apiKey = "YOUR_API_KEY_HERE";

const input = document.querySelector(".search input");
const button = document.querySelector(".search button");

const cityName = document.querySelector(".weather-card h2");
const dateEl = document.querySelector(".date");
const tempEl = document.querySelector(".temp");
const statusEl = document.querySelector(".status");

const humidityEl = document.querySelector(".extra div:nth-child(1) strong");
const windEl = document.querySelector(".extra div:nth-child(2) strong");
const feelsLikeEl = document.querySelector(".extra div:nth-child(3) strong");

button.addEventListener("click", () => {
  const city = input.value.trim();
  if (city) getWeather(city);
});

async function getWeather(city) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${f57037225a3909a89e05f9c5745cd125}&units=metric`
    );

    if (!res.ok) throw new Error("City not found");

    const data = await res.json();
    updateUI(data);
  } catch (error) {
    alert(error.message);
  }
}

function updateUI(data) {
  cityName.innerText = data.name;
  tempEl.innerText = `${Math.round(data.main.temp)}°C`;
  statusEl.innerText = data.weather[0].main;

  humidityEl.innerText = `${data.main.humidity}%`;
  windEl.innerText = `${data.wind.speed} km/h`;
  feelsLikeEl.innerText = `${Math.round(data.main.feels_like)}°C`;

  const today = new Date();
  dateEl.innerText = today.toDateString();
}
