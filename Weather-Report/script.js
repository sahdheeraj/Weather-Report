let cityName = document.querySelector(".weather_city");
let dateTime = document.querySelector(".weather_date_time");
let w_forecast = document.querySelector(".weather_forecast");
let w_icon = document.querySelector(".weather_icon");
let w_temperature = document.querySelector(".weather_temperature");
let w_minTem = document.querySelector(".weather_min");
let w_maxTem = document.querySelector(".weather_max");

let w_feelsLike = document.querySelector(".weather_feelslike");
let w_humidity = document.querySelector(".weather_humidity");
let w_wind = document.querySelector(".weather_wind");
let w_pressure = document.querySelector(".weather_pressure");

let citySearch = document.querySelector(".weather_search");

const getCountryName = (code) => {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(code);
};

const getDateTime = (dt) => {
    const curDate = new Date(dt * 1000);

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
    };
    const formatter = new Intl.DateTimeFormat("en-US", options);
    return formatter.format(curDate);
};

let city = "pune";

citySearch.addEventListener("submit", (e) => {
    e.preventDefault();
    let city_name = document.querySelector(".city_name");
    city = city_name.value.trim();
    if (city) {
        getWeatherData();
    }
    city_name.value = "";
});

const getWeatherData = async () => {
    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=b279c343c58c271506a7c098a20c6b1d&units=metric`;

    try {
        const res = await fetch(weatherUrl);
        const data = await res.json();
        console.log(data);

        // handle invalid city
        if (data.cod !== 200) {
            cityName.innerHTML = "City not found ❌";
            dateTime.innerHTML = "";
            w_forecast.innerHTML = "";
            w_icon.innerHTML = "";
            w_temperature.innerHTML = "";
            w_minTem.innerHTML = "";
            w_maxTem.innerHTML = "";
            w_feelsLike.innerHTML = "";
            w_humidity.innerHTML = "";
            w_wind.innerHTML = "";
            w_pressure.innerHTML = "";
            return;
        }

        const { main, name, weather, wind, sys, dt } = data;
        cityName.innerHTML = `${name}, ${getCountryName(sys.country)}`;
        dateTime.innerHTML = getDateTime(dt);

        w_forecast.innerHTML = weather[0].main;
        w_icon.innerHTML = `<img src="http://openweathermap.org/img/wn/${weather[0].icon}@4x.png"/>`;

        w_temperature.innerHTML = `${main.temp}&#176;`;
        w_minTem.innerHTML = `MIN: ${main.temp_min.toFixed()}&#176;`;
        w_maxTem.innerHTML = `MAX: ${main.temp_max.toFixed()}&#176;`;

        w_feelsLike.innerHTML = `${main.feels_like.toFixed(1)}&#176;`;
        w_humidity.innerHTML = `${main.humidity}%`;
        w_wind.innerHTML = `${wind.speed} m/s`;
        w_pressure.innerHTML = `${main.pressure} hPa`;

    } catch (error) {
        console.error("Error fetching weather data:", error);
        cityName.innerHTML = "Error fetching data ⚠️";
    }
};

window.addEventListener("load", getWeatherData);
