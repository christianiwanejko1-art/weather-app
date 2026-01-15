
const location1 = document.getElementById('location');
const temp = document.getElementById('temp');
const conditions = document.getElementById('conditions');
const feelslike = document.getElementById('feelslike');
const humidity = document.getElementById('humidity');


async function fetchWeatherData(location, unitGroup){
  const apiKey = 'GT6W63DUF3XNN59F5NTTDQZLM';
  const baseUrl = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/';
  const url = `${baseUrl}${encodeURIComponent(location)}?unitGroup=${unitGroup}&key=${apiKey}&contentType=json`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`)
    }
    const weatherData = await response.json();
    const obj = {
      'location':weatherData.address,
      'temp':weatherData.currentConditions.temp,
      'timezone':weatherData.timezone,
      'conditions':weatherData.currentConditions.conditions,
      'feelslike':weatherData.currentConditions.feelslike,
      'humidity':weatherData.currentConditions.humidity,
      'unit group':unitGroup
    }
    return obj
  } catch (error) {
    console.error('Error fetching the weather data:', error);
  }
}

/* Update weather */
async function updateWetherInitial(location){
  const tempObj = await fetchWeatherData(location,'uk')
  location1.textContent = tempObj['location'].charAt(0).toUpperCase() + tempObj['location'].slice(1);
  temp.textContent = `${tempObj['temp']}°C`;
  conditions.textContent = tempObj['conditions']
  feelslike.textContent = `Feels like: ${tempObj['feelslike']}°C`
  humidity.textContent = `Humidity: ${tempObj['humidity']}%`
}
updateWetherInitial('London')

const form1 = document.getElementById('mainForm');

form1.addEventListener('submit', (e) => {
  e.preventDefault()

  const formData = new FormData(form1);
  const search = formData.get('search');
  console.log(search)
  updateWetherInitial(search);
})


