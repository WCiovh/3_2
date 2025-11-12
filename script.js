const API_TOKEN = "rPeCDoZZIjzTvQOyIhTTShUAAewnYcDB";
const BASE_URL = "https://corsproxy.io/?https://www.ncei.noaa.gov/cdo-web/api/v2/stations?limit=50";

function loadStations() {
  fetch(BASE_URL, {
    headers: { token: API_TOKEN }
  })
  .then(response => response.json())
  .then(data => {
    console.log(data);
    const stations = data.results || [];
    const tbody = document.querySelector("#stationsTable tbody");
    tbody.innerHTML = "";

    stations.forEach(station => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${station.id}</td>
        <td>${station.name}</td>
        <td>${station.latitude}</td>
        <td>${station.longitude}</td>
      `;
      tbody.appendChild(row);
    });
  });
}

loadStations();
