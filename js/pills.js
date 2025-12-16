function savePill() {
  const time = document.getElementById("pillTime").value;
  localStorage.setItem("pill", time);
  document.getElementById("pillMsg").textContent =
    "Reminder saved for " + time;
}
