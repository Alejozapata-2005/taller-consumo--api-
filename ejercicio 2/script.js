const inputBox = document.querySelector('.search-bar input');
const searchBtn = document.querySelector('.search-bar button');
const weatherIcon = document.querySelector('.weather-icon');
const weather = document.querySelector('.weather');
const errorMessage = document.querySelector('.error');

async function checkWeather(city) {
    try {
        const apiKey = '8f059f1bddec809adf4fda8176114ec6';  // Cambia aquí
        const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${await response.text()}`);  // Correcto
        }

        const data = await response.json();
        console.log(data);
        updateWeatherUI(data);  // Agregado
    } catch (error) {
        console.error('Error:', error.message);  // .message minúscula
        weather.style.display = 'none';
        errorMessage.style.display = 'block';
        errorMessage.querySelector('error').textContent = error.message;  // Muestra mensaje real
    }
}

function updateWeatherUI(data) {
    document.querySelector('.temp').innerHTML = `${Math.round(data.main.temp)} &deg;C`;
    document.querySelector('.city').innerHTML = `${data.name}, ${data.sys.country}`;
    document.querySelector('.humidity').innerHTML = `${data.main.humidity}%`;
    document.querySelector('.wind').innerHTML = `${Math.round(data.wind.speed)} km/h`;

    const weatherIcons = {
        Clear: './images/clear.png',
        Snow: './images/snow.png',
        Rain: './images/rain.png',
        Clouds: './images/clouds.png'
    };
    weatherIcon.src = weatherIcons[data.weather[0].main] || './images/rain.png';

    weather.style.display = 'block';
    errorMessage.style.display = 'none';
}

// Eventos (agrega estos)
searchBtn.addEventListener('click', () => checkWeather(inputBox.value.trim()));
inputBox.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') checkWeather(inputBox.value.trim());
});


weather.style.display = 'none';
errorMessage.style.display = 'none';


