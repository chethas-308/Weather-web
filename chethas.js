
async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();

    const error = document.getElementById("error");

    if (city === "") {
        error.innerText = "Please enter a city name!";
        return;
    }

    error.innerText = "Loading weather...";

    try {

        // Find city coordinates
        const geoURL =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);
        const geoData = await geoResponse.json();

        if (!geoData.results) {
            throw new Error("City not found!");
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // Get weather information
        const weatherURL =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);
        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        // Display city and weather
        document.getElementById("city").innerText =
            location.name;

        document.getElementById("temperature").innerText =
            current.temperature_2m + "°C";

        document.getElementById("humidity").innerText =
            current.relative_humidity_2m + "%";

        document.getElementById("wind").innerText =
            current.wind_speed_10m + " km/h";

        // Weather conditions
        const code = current.weather_code;

        let description = "";
        let icon = "";

        if (code === 0) {
            description = "Clear Sky";
            icon = "☀️";
        }
        else if (code <= 3) {
            description = "Partly Cloudy";
            icon = "⛅";
        }
        else if (code <= 48) {
            description = "Foggy";
            icon = "🌫️";
        }
        else if (code <= 67) {
            description = "Rainy";
            icon = "🌧️";
        }
        else if (code <= 77) {
            description = "Snowy";
            icon = "❄️";
        }
        else {
            description = "Thunderstorm";
            icon = "⛈️";
        }

        document.getElementById("description").innerText =
            description;

        document.getElementById("icon").innerText = icon;

        error.innerText = "";

    }
    catch (err) {
        error.innerText = err.message;
    }
}
