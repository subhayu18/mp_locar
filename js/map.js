let map = L.map('map').setView([22.57, 88.36], 10);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png')
  .addTo(map);

function updateMap(carList) {
  map.eachLayer(layer => {
    if (layer instanceof L.Marker) map.removeLayer(layer);
  });

  carList.forEach(car => {
    L.marker([car.lat, car.lng])
      .addTo(map)
      .bindPopup(car.name);
  });
}