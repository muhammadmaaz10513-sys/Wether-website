const Api_key = "c27af44c8277f0b14d1000299eff81b2";

// Get DOM elements
const searchBox = document.querySelector(".search-box input");
const weatherIcon = document.querySelector(".weather-icon");
const temperature = document.querySelector(".temperature");
const city = document.querySelector(".city");
const description = document.querySelector(".description");
const humidityValue = document.querySelector(".details .detail-box:nth-child(1) h3");
const windValue = document.querySelector(".details .detail-box:nth-child(2) h3");

// Weather icon mapping
function getWeatherIcon(condition) {
    const iconMap = {
        "Clear": "☀️",
        "Clouds": "☁️",
        "Rain": "🌧️",
        "Drizzle": "🌦️",
        "Thunderstorm": "⛈️",
        "Snow": "❄️",
        "Mist": "🌫️",
        "Smoke": "🌫️",
        "Haze": "🌫️",
        "Dust": "🌫️",
        "Fog": "🌫️",
        "Sand": "🌫️",
        "Ash": "🌫️",
        "Squall": "🌪️",
        "Tornado": "🌪️"
    };
    return iconMap[condition] || "🌤️";
}

function success(response) {
    return response.json();
}

function finalData(data) {
    const temp = Math.round(data.main.temp);
    const cityName = data.name;
    const weatherMain = data.weather[0].main;
    const weatherDesc = data.weather[0].description;
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;

    // Update DOM elements
    temperature.textContent = temp + "°C";
    city.textContent = cityName;
    description.textContent = weatherDesc.charAt(0).toUpperCase() + weatherDesc.slice(1);
    weatherIcon.textContent = getWeatherIcon(weatherMain);
    humidityValue.textContent = humidity + "%";
    windValue.textContent = Math.round(windSpeed) + " km/h";
}

function error(err) {
    alert("City not found. Please try again.");
    console.log(err);
}

function checkWeather(cityName = "Karachi") {
    fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${Api_key}&units=metric`
    )
    .then(success)
    .then(finalData)
    .catch(error);
}

// Event listener for search
searchBox.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        const cityName = searchBox.value.trim();
        if (cityName) {
            checkWeather(cityName);
            searchBox.value = "";
        }
    }
});

// Load default weather on page load
checkWeather();














