let selectedCar = null;

// 📍 Get user location
navigator.geolocation.getCurrentPosition(success, error);

function success(position) {
  const userLat = position.coords.latitude;
  const userLng = position.coords.longitude;

  findNearbyLocations(userLat, userLng);
}

function error() {
  populateFallbackLocations();
}

// 📏 Haversine Formula (distance in km)
function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;

  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) *
    Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// 📍 Find nearby locations
function findNearbyLocations(userLat, userLng) {
  const dropdown = document.getElementById("locationSelect");
  dropdown.innerHTML = "";

  const nearby = locations
    .map(loc => ({
      ...loc,
      distance: getDistance(userLat, userLng, loc.lat, loc.lng)
    }))
    .filter(loc => loc.distance < 100) // 🔥 radius control
    .sort((a, b) => a.distance - b.distance);

  if (nearby.length === 0) {
    populateFallbackLocations();
    return;
  }

  nearby.forEach(loc => {
    const option = document.createElement("option");
    option.value = loc.name.toLowerCase();
    option.text = `${loc.name} (${loc.distance.toFixed(1)} km)`;
    dropdown.appendChild(option);
  });
}

// fallback
function populateFallbackLocations() {
  const dropdown = document.getElementById("locationSelect");
  dropdown.innerHTML = `
    <option value="delhi">Delhi</option>
    <option value="mumbai">Mumbai</option>
    <option value="kolkata">Kolkata</option>
  `;
}

// 🚗 existing car logic stays same
document.getElementById("locationSelect")
  .addEventListener("change", function () {

    const selectedLoc = locations.find(
  loc => loc.name.toLowerCase() === this.value.toLowerCase()
);

if (selectedLoc) {
  map.setView([selectedLoc.lat, selectedLoc.lng], 12);
}});

function renderCars() {
  const container = document.getElementById("carList");
  container.innerHTML = "";

  cars.forEach(car => {
    const div = document.createElement("div");
    div.innerHTML = `
    <strong>${car.name}</strong><br>
    <span>${car.price}</span>
  `;

    div.onclick = () => {
      selectedCar = car;

      document.querySelectorAll("#carList div")
        .forEach(el => el.classList.remove("active"));

      div.classList.add("active");

      document.getElementById("selectedDetails").innerText =
        `${car.name} | ${car.price}`;
    };

    container.appendChild(div); // ✅ MISSING LINE
  });

  updateMap(cars);
}

// 🔥 IMPORTANT: call it once
renderCars();