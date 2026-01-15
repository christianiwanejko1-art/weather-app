async function getWeather(location, unitGroup) {
  const safeLocation = encodeURIComponent(location);

  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${safeLocation}?unitGroup=${unitGroup}&key=GT6W63DUF3XNN59F5NTTDQZLM&contentType=json`;

  const response = await fetch(url);

  // If server returns HTML/text error, don't try to JSON parse it
  if (!response.ok) {
    const msg = await response.text();
    throw new Error(`API error (${response.status}): ${msg}`);
  }

  const data = await response.json();

  return {
    address: data.address,
    temp: data.currentConditions?.temp,
    timezone: data.timezone,
    description: data.description,
  };
}

async function main(location, unitGroup) {
  try {
    const weather = await getWeather(location, unitGroup);
    console.log(weather);
  } catch (err) {
    console.error(err.message);
  }
}

const weatherForm = document.getElementById("weatherForm");

weatherForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(weatherForm);
  const location = formData.get("location");
  const unitGroup = formData.get("country"); // consider renaming this field to "unitGroup"

  main(location, unitGroup);
});
