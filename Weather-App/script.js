const apiKey = "250d3898b8209a313713bbdec2892529"; // Add your OpenWeather API Key

function getWeather() {
    let city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    )
        .then((response) => response.json())
        .then((data) => {
            if (data.cod == "404") {
                document.getElementById("weatherResult").innerHTML =
                    "<p>City not found.</p>";
                return;
            }

            document.getElementById("weatherResult").innerHTML = `
                <h3>${data.name}, ${data.sys.country}</h3>
                <p>Temperature: <b>${data.main.temp}°C</b></p>
                <p>Condition: <b>${data.weather[0].description}</b></p>
                <p>Humidity: <b>${data.main.humidity}%</b></p>
                <p>Wind: <b>${data.wind.speed} m/s</b></p>
            `;
        })
        .catch(() => {
            document.getElementById("weatherResult").innerHTML =
                "<p>Error fetching data.</p>";
        });
}
