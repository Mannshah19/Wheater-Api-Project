const API_KEY = "3c6ea8476b8415c1372081100e073041";

async function getWeatherByCity() {
    const city = document.getElementById("city").value.trim();

    if (!city) {
        alert("Please enter a city name.");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    await getWeather(url);
}

async function getWeatherByCoords() {
    const lat = document.getElementById("lat").value.trim();
    const lon = document.getElementById("lon").value.trim();

    if (!lat || !lon) {
        alert("Please enter latitude and longitude.");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    await getWeather(url);
}

async function getCurrentLocation() {
    if (!navigator.geolocation) {
        alert("Geolocation is not supported by your browser.");
        return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
        const lat = position.coords.latitude.toFixed(4);
        const lon = position.coords.longitude.toFixed(4);

        document.getElementById("lat").value = lat;
        document.getElementById("lon").value = lon;

        await getWeatherByCoords();
    }, () => {
        alert("Unable to retrieve your location.");
    });
}

async function getWeather(url) {
    try {
        document.body.style.cursor = "wait";

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok || Number(data.cod) !== 200) {
            alert(data.message || "Weather data not found.");
            return;
        }

        displayWeather(data);

    } catch (error) {
        console.error(error);
        alert("Something went wrong while fetching weather data.");
    } finally {
        document.body.style.cursor = "default";
    }
}

function displayWeather(data) {
    document.getElementById("weather").classList.remove("d-none");

    document.getElementById("location").innerHTML = `${data.name}, ${data.sys.country}`;

    document.getElementById("temp").innerHTML = `${Math.round(data.main.temp)}°C`;

    document.getElementById("desc").innerHTML = data.weather[0].description
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

    document.getElementById("icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    document.getElementById("feels").innerHTML = `${Math.round(data.main.feels_like)}°C`;

    document.getElementById("humidity").innerHTML = `${data.main.humidity}%`;

    document.getElementById("wind").innerHTML = `${Math.round(data.wind.speed * 3.6)} km/h`;

    document.getElementById("visibility").innerHTML = `${Math.round(data.visibility / 1000)} km`;

    document.getElementById("pressure").innerHTML = `${data.main.pressure} hPa`;

    document.getElementById("sunrise").innerHTML = new Date(data.sys.sunrise * 1000).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

    document.getElementById("sunset").innerHTML = new Date(data.sys.sunset * 1000).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

    changeTheme(data.weather[0].main);
}

function changeTheme(weather) {
    const card = document.querySelector(".weather-card");

    card.classList.remove(
        "clear",
        "clouds",
        "rain",
        "drizzle",
        "thunderstorm",
        "snow",
        "mist",
        "fog",
        "haze"
    );

    card.classList.add(weather.toLowerCase());
}

document.getElementById("city").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        getWeatherByCity();
    }
});