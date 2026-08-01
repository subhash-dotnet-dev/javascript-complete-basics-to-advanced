// ======================================
// Day 25
// SkyCast Pro
// ======================================

const apiKey = 'YOUR_API_KEY';

const city = document.getElementById('city');

const searchBtn = document.getElementById('searchBtn');

const cityName = document.getElementById('cityName');

const temperature = document.getElementById('temperature');

const condition = document.getElementById('condition');

searchBtn.addEventListener('click', getWeather);

async function getWeather() {
  const location = city.value.trim();

  if (location === '') return;

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${apiKey}`,
    );

    const data = await response.json();

    cityName.textContent = data.name;

    temperature.textContent = `${Math.round(data.main.temp)}°C`;

    condition.textContent = data.weather[0].main;
  } catch {
    cityName.textContent = 'City Not Found';

    temperature.textContent = '--';

    condition.textContent = 'Please Try Again';
  }
}
