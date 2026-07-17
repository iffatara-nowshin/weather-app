const btn = document.getElementById("btn");
const city = document.getElementById("city");
const weather = document.getElementById("weather");
const apiKey = "18e5b4fadcb069c7e9bbd1ca68b9ad10";
btn.addEventListener("click", async function () {
    const cityName = city.value;

    if (cityName === "") {
        alert("Please enter a city name");
        return;
    }
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            weather.innerHTML = "<h3>City Not Found</h3>";
            return;
        }
        weather.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Weather: ${data.weather[0].main}</p>
            <p>Humidity: ${data.main.humidity}%</p>
        `;

    } catch (error) {
        weather.innerHTML = "<h3>Something went wrong!</h3>";
    }
});