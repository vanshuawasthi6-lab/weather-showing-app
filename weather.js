const apiKey = "bf105cc4fb861130e60e06e6ce872d41"; // Replace with your OpenWeatherMap API key
console.log(apiKey)
async function getWeather() {
    const city = document.getElementById("cityInput").value;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === 200) {
            document.getElementById("cityName").innerText = data.name;
            document.getElementById("temperature").innerText = 
                `Temperature: ${data.main.temp} °C`;
            document.getElementById("description").innerText = 
                `Condition: ${data.weather[0].description}`;
            document.getElementById("humidity").innerText = 
                `Humidity: ${data.main.humidity}%`;
            document.getElementById("wind").innerText = 
                `Wind Speed: ${data.wind.speed} m/s`;
        } else {
            alert("City not found!");
        }

    } catch (error) {
        alert("Error fetching data");
        console.error(error);
    }
}
