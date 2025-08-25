let is24Hour = false; // default is 12-hour mode
let isLightTheme = false; // default is dark theme

function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  let ampm = "";
  if (!is24Hour) {
    ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12; // convert to 12-hour
  }

  hours = hours.toString().padStart(2, '0');
  minutes = minutes.toString().padStart(2, '0');
  seconds = seconds.toString().padStart(2, '0');

  const timeString = `${hours}:${minutes}:${seconds} ${is24Hour ? "" : ampm}`;
  document.getElementById("clock").textContent = timeString.trim();

  // Date
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById("date").textContent = now.toLocaleDateString(undefined, options);
}

// Toggle 12/24 hour format
document.getElementById("toggleFormat").addEventListener("click", () => {
  is24Hour = !is24Hour;
  document.getElementById("toggleFormat").textContent = is24Hour
    ? "Switch to 12-hour"
    : "Switch to 24-hour";
  updateClock();
});

// Toggle Dark/Light theme
document.getElementById("toggleTheme").addEventListener("click", () => {
  isLightTheme = !isLightTheme;
  document.body.classList.toggle("light-theme", isLightTheme);
  document.getElementById("toggleTheme").textContent = isLightTheme
    ? "Switch to Dark Theme"
    : "Switch to Light Theme";
});

setInterval(updateClock, 1000);
updateClock(); // run immediately