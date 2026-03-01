function confirmBooking() {
  if (!selectedCar) {
    alert("Select a car first!");
    return;
  }

  const drivers = ["Rahul", "Aman", "Vikram", "Arjun", "Rohit"];
  const randomDriver = drivers[Math.floor(Math.random() * drivers.length)];

  const message = `${randomDriver} (driver) will contact you soon 📞
  Phone: 9${Math.floor(100000000 + Math.random()*900000000)}
  Vehicle: ${selectedCar.name}`;

  document.getElementById("popupText").innerText = message;
  document.getElementById("popup").classList.remove("hidden");
}

function closePopup() {
  document.getElementById("popup").classList.add("hidden");
}