const input = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const cityName = document.getElementById("cityName");
const temp = document.getElementById("temperature");
const humidity = document.getElementById("humidity");

const f = async ()=>{
    let city = input.value
const url = `http://localhost:3000/weather/${city}`
const options = {
    method : "GET",
    headers : {
        "Content-Type":"application/json"
    }
}

try {
	const response = await fetch(url, options);
	console.log(response);

	const result = await response.json();
	console.log(result);
    cityName.innerText = result.city;
    temp.innerText = result.temperature;
    humidity.innerText = "Humidity"+result.humidity
} catch (error) {
	console.error("Write valid city !");
}
}

searchBtn.addEventListener("click",f);