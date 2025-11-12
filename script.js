const API_TOKEN = "rPeCDoZZIjzTvQOyIhTTShUAAewnYcDB";
const BASE_URL = "https://corsproxy.io/?https://www.ncei.noaa.gov/cdo-web/api/v2/stations?limit=50";
const BASE_URL2 = "https://corsproxy.io/?https://www.ncei.noaa.gov/cdo-web/api/v2/datasets?limit=50";

function loadDatasets() {
  fetch(BASE_URL2, {
    headers: { token: API_TOKEN }
  })
  .then(response => response.json())
  .then(data => {
    const datasets = data.results || [];
    const tbody = document.querySelector("#datasetsTable tbody");
    tbody.innerHTML = "";

    datasets.forEach(dataset => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${dataset.id}</td>
        <td>${dataset.name}</td>
        <td>${dataset.description}</td>
      `;
      tbody.appendChild(row);
    });
  });
}

loadDatasets();

/*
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
*/

