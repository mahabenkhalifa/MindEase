// Initialize dashboard
function initDoctorDashboard() {
  const doctor = JSON.parse(localStorage.getItem("doctor") || '{"name":"John Doe"}');
  document.getElementById("doctorNameDisplay").textContent = doctor.name;

  if (!localStorage.getItem("patients")) localStorage.setItem("patients", "[]");
  loadPatientSelect();
}

// Load patient dropdown
function loadPatientSelect() {
  const patients = JSON.parse(localStorage.getItem("patients"));
  const select = document.getElementById("patientSelect");
  select.innerHTML = `<option value="">Select a patient</option>`;
  patients.forEach((p, i) => {
    select.innerHTML += `<option value="${i}">${p.name}</option>`;
  });
}

// Add new patient
function addNewPatient() {
  const name = document.getElementById("newPatientName").value.trim();
  const condition = document.getElementById("newPatientCondition").value;
  if (!name) return simulateNotification("Please enter patient name.");

  const patients = JSON.parse(localStorage.getItem("patients"));
  patients.push({
    name,
    condition,
    moodHistory: [],
    pill: {}
  });
  localStorage.setItem("patients", JSON.stringify(patients));
  document.getElementById("newPatientName").value = "";
  loadPatientSelect();
  simulateNotification(`Patient "${name}" added successfully 🌿`);
}

// Load selected patient data
function loadPatientData() {
  const index = document.getElementById("patientSelect").value;
  if (index === "") return (document.getElementById("patientInfoCard").style.display = "none");

  const patients = JSON.parse(localStorage.getItem("patients"));
  const patient = patients[index];

  document.getElementById("patientName").textContent = patient.name;
  document.getElementById("patientCondition").textContent = patient.condition;

  // Mood history timeline
  const timeline = document.getElementById("patientMoodHistory");
  timeline.innerHTML = patient.moodHistory.length
    ? patient.moodHistory.map(h => `<li>${h.date} — ${h.mood}</li>`).join("")
    : "<li>No mood history yet.</li>";

  // Mood bars
  const good = patient.moodHistory.filter(h => h.mood === "Good").length;
  const neutral = patient.moodHistory.filter(h => h.mood === "Neutral").length;
  const bad = patient.moodHistory.filter(h => h.mood === "Bad").length;

  const barsContainer = document.getElementById("patientMoodBars");
  barsContainer.innerHTML = `
    <div class="bar good" style="height:${20 + good*20}px">Good</div>
    <div class="bar neutral" style="height:${20 + neutral*20}px">Neutral</div>
    <div class="bar bad" style="height:${20 + bad*20}px">Bad</div>
  `;

  // Medication
  document.getElementById("patientMedication").textContent =
    patient.pill.name ? `${patient.pill.name} at ${patient.pill.time}` : "No medication recorded";

  document.getElementById("patientInfoCard").style.display = "block";
}

// Download patient report
function downloadPatientReport() {
  const index = document.getElementById("patientSelect").value;
  if (index === "") return simulateNotification("Please select a patient first.");

  const patients = JSON.parse(localStorage.getItem("patients"));
  const patient = patients[index];

  const report = `
Patient Mental Health Report
----------------------------
Name: ${patient.name}
Condition: ${patient.condition}

Mood History:
${patient.moodHistory.length ? patient.moodHistory.map(h => `${h.date} - ${h.mood}`).join("\n") : "No data"}

Medication:
${patient.pill.name ? patient.pill.name + " at " + patient.pill.time : "No medication recorded"}

This report is informational and does not replace professional diagnosis.
  `;

  const blob = new Blob([report], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${patient.name}_Report.txt`;
  link.click();
}

// Notification
function simulateNotification(msg) {
  const notif = document.getElementById("notification");
  notif.textContent = msg;
  notif.classList.add("show");
  setTimeout(() => notif.classList.remove("show"), 3000);
}
