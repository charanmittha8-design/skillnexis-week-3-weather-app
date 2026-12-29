
const apiKey = window.OPENWEATHER_API_KEY;

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    if (!apiKey) {
        alert("API key not found. Please check config.js");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            const errorData = await response.json();

            console.log("API Error:", response.status, errorData);

            throw new Error(
                `API Error ${response.status}: ${errorData.message}`
            );
        }

        const data = await response.json();

        document.getElementById("cityName").textContent =
            data.name + ", " + data.sys.country;

        document.getElementById("temperature").textContent =
            `${Math.round(data.main.temp)}°C`;

        document.getElementById("condition").textContent =
            data.weather[0].description;

        document.getElementById("humidity").textContent =
            data.main.humidity;

    } catch (error) {

        console.error("Weather Error:", error);
        alert(error.message);

    }
}

