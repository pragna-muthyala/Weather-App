
// ==================================
// WEATHER NOW 2.0 - JAVASCRIPT
// ==================================

// Sample weather information
const weatherData = {
    hyderabad: {
        name: "Hyderabad, India",
        temperature: 28,
        condition: "Partly Cloudy",
        icon: "🌤️",
        feelsLike: 30,
        humidity: 65,
        wind: 12,
        visibility: 10,
        sunrise: "6:15 AM",
        sunset: "6:20 PM",
        uv: "5 Moderate"
    },

    delhi: {
        name: "Delhi, India",
        temperature: 24,
        condition: "Sunny",
        icon: "☀️",
        feelsLike: 26,
        humidity: 48,
        wind: 10,
        visibility: 8,
        sunrise: "6:45 AM",
        sunset: "5:30 PM",
        uv: "6 High"
    },

    mumbai: {
        name: "Mumbai, India",
        temperature: 31,
        condition: "Cloudy",
        icon: "☁️",
        feelsLike: 34,
        humidity: 78,
        wind: 16,
        visibility: 9,
        sunrise: "7:00 AM",
        sunset: "6:10 PM",
        uv: "7 High"
    },

    bengaluru: {
        name: "Bengaluru, India",
        temperature: 25,
        condition: "Light Rain",
        icon: "🌦️",
        feelsLike: 26,
        humidity: 72,
        wind: 11,
        visibility: 9,
        sunrise: "6:20 AM",
        sunset: "6:05 PM",
        uv: "4 Moderate"
    },

    chennai: {
        name: "Chennai, India",
        temperature: 32,
        condition: "Sunny",
        icon: "☀️",
        feelsLike: 36,
        humidity: 70,
        wind: 14,
        visibility: 10,
        sunrise: "6:25 AM",
        sunset: "5:50 PM",
        uv: "8 Very High"
    },

    kolkata: {
        name: "Kolkata, India",
        temperature: 27,
        condition: "Cloudy",
        icon: "☁️",
        feelsLike: 29,
        humidity: 68,
        wind: 9,
        visibility: 8,
        sunrise: "6:00 AM",
        sunset: "5:15 PM",
        uv: "5 Moderate"
    },

    pune: {
        name: "Pune, India",
        temperature: 26,
        condition: "Clear Sky",
        icon: "🌤️",
        feelsLike: 27,
        humidity: 55,
        wind: 13,
        visibility: 10,
        sunrise: "6:35 AM",
        sunset: "6:15 PM",
        uv: "5 Moderate"
    }
};


// Get HTML elements
const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");

const cityName = document.getElementById("cityName");
const currentTemp = document.getElementById("currentTemp");
const weatherCondition = document.getElementById("weatherCondition");
const weatherIcon = document.getElementById("weatherIcon");
const feelsLike = document.getElementById("feelsLike");

const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const visibility = document.getElementById("visibility");

const insightFeelsLike = document.getElementById("insightFeelsLike");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");
const uvIndex = document.getElementById("uvIndex");

const weatherDate = document.getElementById("weatherDate");


// Display today's date
const today = new Date();

weatherDate.textContent = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});


// Create a message area for search errors
const message = document.createElement("p");

message.id = "searchMessage";
message.style.color = "#ff9999";
message.style.fontSize = "12px";
message.style.marginTop = "10px";
message.setAttribute("aria-live", "polite");

searchForm.appendChild(message);


// Function to update weather information
function updateWeather(city) {

    const data = weatherData[city.toLowerCase().trim()];

    if (!data) {
        message.textContent =
            "City not available. Try Hyderabad, Delhi, Mumbai, Bengaluru, Chennai, Kolkata or Pune.";
        return;
    }

    // Update current weather
    cityName.textContent = data.name;
    currentTemp.textContent = data.temperature + "°";
    weatherCondition.textContent = data.condition;
    weatherIcon.textContent = data.icon;

    feelsLike.textContent = `Feels like ${data.feelsLike}°C`;

    // Update weather summary
    humidity.textContent = data.humidity + "%";
    windSpeed.textContent = data.wind + " km/h";
    visibility.textContent = data.visibility + " km";

    // Update insights
    insightFeelsLike.textContent = data.feelsLike + "°C";
    sunrise.textContent = data.sunrise;
    sunset.textContent = data.sunset;
    uvIndex.textContent = data.uv;

    // Clear error message
    message.textContent = "";
}


// Search form event
searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name.";
        return;
    }

    updateWeather(city);

});


// Load default city
updateWeather("Hyderabad");

console.log("WeatherNow 2.0 is ready!");
