const cityInput = document.getElementById("searchInput");
const result = document.getElementById("location");

function getWeather() {

    const city = cityInput.value;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=cbea8be86625e4f90f67ab796d471f6f&units=metric`)
        .then(response => response.json())
        .then(data => {

            console.log(data);

            result.innerHTML = `
                <h3>${data.name}</h3>
                <p> Temperature: ${data.main.temp} °C</p>
                <p>Weather: ${data.weather[0].main}</p>
               
            `;

        })
        .catch(error => {
            console.log(error);
            result.innerHTML = "Something went wrong!";
        });

}