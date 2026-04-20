

const apiKey = "1c20ff63ff3b34bf8a9c79f26db0ad09";



// 🌍 Auto location
navigator.geolocation.getCurrentPosition(pos => {
    getWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
});

// 🌧 Rain Animation
const canvas = document.getElementById("rainCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let rainDrops = Array(100).fill(0);

function drawRain() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255,255,255,0.5)";

    rainDrops.forEach((y, i) => {
        ctx.fillRect(i * 15, y, 2, 10);
        rainDrops[i] = y > canvas.height ? 0 : y + 10;
    });

    requestAnimationFrame(drawRain);
}
drawRain();

// 🔍 Search
async function getWeather() {
    const city = document.getElementById("city").value;

    const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await res.json();
    displayWeather(data);
    getForecast(city);
}

// 📍 Location
async function getWeatherByCoords(lat, lon) {
    const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );

    const data = await res.json();
    displayWeather(data);
    getForecast(data.name);
}

// 🌤 Display
function displayWeather(data) {
    const weatherMain = data.weather[0].main.toLowerCase();
    const hour = new Date().getHours();

    // 🌈 Background logic
    if (hour > 18 || hour < 6) {
        document.getElementById("bg").style.background =
            "linear-gradient(135deg, #0f2027, #203a43)";
    } else if (weatherMain.includes("rain")) {
        document.getElementById("bg").style.background =
            "linear-gradient(135deg, #2c3e50, #4ca1af)";
    } else if (weatherMain.includes("clear")) {
        document.getElementById("bg").style.background =
            "linear-gradient(135deg, #fbc2eb, #a6c1ee)";
    } else {
        document.getElementById("bg").style.background =
            "linear-gradient(135deg, #bdc3c7, #2c3e50)";
    }

    document.getElementById("weather").innerHTML = `
        <h3>${data.name}</h3>
        <div class="icon">
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
        </div>
        <div class="temp">${data.main.temp}°C</div>
        <p>${data.weather[0].main}</p>
    `;
}

// 📊 Forecast
async function getForecast(city) {
    const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await res.json();

    let html = "";

    for (let i = 0; i < 5; i++) {
        const item = data.list[i * 8];

        html += `
            <div class="forecast-card">
                <p>${new Date(item.dt_txt).toLocaleDateString()}</p>
                <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png">
                <p>${item.main.temp}°C</p>
            </div>
        `;
    }

    document.getElementById("forecast").innerHTML = html;
}