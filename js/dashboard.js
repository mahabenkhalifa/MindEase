const diseaseConfig = {
  Depression: {
    color: "#a393eb",
    dailyQuestions: [
      "Did you find the strength to get out of bed today?",
      "Did you eat at least one proper meal?",
      "Did you feel a lack of interest in things you usually enjoy?"
    ],
    doctorTip: "Depression often reduces energy and motivation. Focus on small achievable goals and maintain gentle routines."
  },
  Anxiety: {
    color: "#f5c7f7",
    dailyQuestions: [
      "Did you feel excessive worry today?",
      "Did your heart race or breathing feel fast?",
      "Were you able to calm yourself during anxious moments?"
    ],
    doctorTip: "Anxiety can be managed with controlled breathing, grounding exercises, and limiting overstimulation."
  },
  Stress: {
    color: "#5e63b6",
    dailyQuestions: [
      "Did you feel overwhelmed by responsibilities today?",
      "Did you take at least one break?",
      "Did you allow yourself to rest mentally?"
    ],
    doctorTip: "Chronic stress impacts both mental and physical health. Prioritize rest and set boundaries when possible."
  }
};

function initDashboard() {
  const type = localStorage.getItem("mentalType") || "Depression";
  const config = diseaseConfig[type];

  // Personalized greeting
  const userName = localStorage.getItem("userName") || "User";
  document.getElementById("welcome").textContent = `Welcome back, ${userName} 🌿`;

  document.getElementById("progressMsg").textContent = "This space is adapted to support your current mental state.";
  document.getElementById("dailyQuestion").textContent =
    config.dailyQuestions[Math.floor(Math.random() * config.dailyQuestions.length)];
  document.getElementById("doctorTip").textContent = config.doctorTip;

  // Set primary color
  document.documentElement.style.setProperty("--primary", config.color);

  // Set breathing colors dynamically
  document.documentElement.style.setProperty("--inhale-color", config.color);
  document.documentElement.style.setProperty("--hold-color", shadeColor(config.color, 30));
  document.documentElement.style.setProperty("--exhale-color", shadeColor(config.color, -20));

  document.querySelector(".bubble.depression").style.display = type === "Depression" ? "block" : "none";
  document.querySelector(".bubble.anxiety").style.display = type === "Anxiety" ? "block" : "none";
  document.querySelector(".bubble.stress").style.display = type === "Stress" ? "block" : "none";

  updateHistory();
}
function updateHistory() {
  const history = JSON.parse(localStorage.getItem("moodHistory") || "[]");

  const timelineContainer = document.getElementById("historyTimeline");
  timelineContainer.innerHTML = `
    <table class="timeline-table">
      <tr><th>Date</th><th>Mood</th></tr>
      ${history.map(h => `<tr><td>${h.date}</td><td class="${h.mood.toLowerCase()}">${h.mood}</td></tr>`).join('')}
    </table>
  `;

  let good = history.filter(h => h.mood === "Good").length;
  let neutral = history.filter(h => h.mood === "Neutral").length;
  let bad = history.filter(h => h.mood === "Bad").length;
  const total = good + neutral + bad;

  document.getElementById("barGood").style.height = 20 + good * 20 + "px";
  document.getElementById("barNeutral").style.height = 20 + neutral * 20 + "px";
  document.getElementById("barBad").style.height = 20 + bad * 20 + "px";

  // Mood percentages
  const moodPercentDiv = document.getElementById("moodPercent");
  if (moodPercentDiv) {
    moodPercentDiv.innerHTML = total
      ? `Mood percentages: Good ${(good/total*100).toFixed(0)}% | Neutral ${(neutral/total*100).toFixed(0)}% | Bad ${(bad/total*100).toFixed(0)}%`
      : "No moods logged yet.";
  }
}


// Helper function to lighten/darken colors
function shadeColor(color, percent) {
  let f=parseInt(color.slice(1),16),
      t=percent<0?0:255,
      p=Math.abs(percent)/100,
      R=f>>16,
      G=f>>8&0x00FF,
      B=f&0x0000FF;
  return "#"+(0x1000000 + (Math.round((t-R)*p)+R)*0x10000 + (Math.round((t-G)*p)+G)*0x100 + (Math.round((t-B)*p)+B)).toString(16).slice(1);
}


function selectMood(type) {
  localStorage.setItem("mentalType", type);
  initDashboard();
}

// Mood logging
function saveMood(mood) {
  const history = JSON.parse(localStorage.getItem("moodHistory") || "[]");
  const today = new Date().toLocaleDateString();
  if (history.find(h => h.date === today)) {
    simulateNotification("You already logged your mood today 🌿");
    return;
  }
  history.push({ mood, date: today });
  localStorage.setItem("moodHistory", JSON.stringify(history));
  updateHistory();
  simulateNotification(`Mood "${mood}" saved 💙`);
}

// Render history
function updateHistory() {
  const history = JSON.parse(localStorage.getItem("moodHistory") || "[]");

  const timelineContainer = document.getElementById("historyTimeline");
  timelineContainer.innerHTML = `
    <table class="timeline-table">
      <tr><th>Date</th><th>Mood</th></tr>
      ${history.map(h => `<tr><td>${h.date}</td><td class="${h.mood.toLowerCase()}">${h.mood}</td></tr>`).join('')}
    </table>
  `;

  let good = history.filter(h => h.mood === "Good").length;
  let neutral = history.filter(h => h.mood === "Neutral").length;
  let bad = history.filter(h => h.mood === "Bad").length;

  document.getElementById("barGood").style.height = 20 + good * 20 + "px";
  document.getElementById("barNeutral").style.height = 20 + neutral * 20 + "px";
  document.getElementById("barBad").style.height = 20 + bad * 20 + "px";
}

// Doctor section
function saveDoctor() {
  const name = document.getElementById("doctorName").value.trim();
  const email = document.getElementById("doctorEmail").value.trim();
  const msg = document.getElementById("doctorMsg");
  if (!name || !email) {
    msg.textContent = "Please enter doctor name and email.";
    msg.style.color = "red";
    return;
  }
  localStorage.setItem("doctor", JSON.stringify({ name, email }));
  msg.textContent = `Doctor ${name} added ✅`;
  msg.style.color = "green";
  simulateNotification(`Doctor "${name}" added successfully`);
}

function viewHistoryAsDoctor() {
  const history = JSON.parse(localStorage.getItem("moodHistory") || "[]");
  const pill = JSON.parse(localStorage.getItem("pill") || "{}");
  const type = localStorage.getItem("mentalType");
  const doctor = JSON.parse(localStorage.getItem("doctor") || "{}");
  if (!doctor.name) return simulateNotification("No doctor assigned yet.");

  let report = `Patient report for Dr. ${doctor.name}\nCondition: ${type}\n\nMood history:\n${history.map(h => `${h.date} - ${h.mood}`).join("\n")}\n\nMedication:\n${pill.name ? pill.name + " at " + pill.time : "No medication recorded"}`;
  alert(report);
}

// Medication
function savePill() {
  const name = document.getElementById("pillName").value.trim();
  const time = document.getElementById("pillTime").value;
  const msg = document.getElementById("pillMsg");
  if (!name || !time) { msg.textContent = "Please enter the medication name and time."; msg.style.color = "red"; return; }
  localStorage.setItem("pill", JSON.stringify({ name, time }));
  msg.textContent = `💊 Reminder set for ${name} at ${time}`;
  msg.style.color = "green";
}

// Breathing
function startBreathing() {
  const circle = document.getElementById("breathCircle");
  const text = document.getElementById("breathText");
  text.textContent = "Inhale"; circle.className = "inhale";
  setTimeout(() => { text.textContent = "Hold"; circle.className = "hold"; }, 4000);
  setTimeout(() => { text.textContent = "Exhale"; circle.className = "exhale"; }, 8000);
}

// Report
function exportReport() {
  const history = JSON.parse(localStorage.getItem("moodHistory") || "[]");
  const pill = JSON.parse(localStorage.getItem("pill") || "{}");
  const type = localStorage.getItem("mentalType");
  let report = `Patient mental health report\nCondition: ${type}\nMood history:\n${history.map(h => `${h.date} - ${h.mood}`).join("\n")}\nMedication:\n${pill.name ? pill.name + " at " + pill.time : "No medication recorded"}`;
  const blob = new Blob([report], { type: "text/plain" });
  const link = document.createElement("a"); link.href = URL.createObjectURL(blob); link.download = "MindEase_Report.txt"; link.click();
}

// Calm mode
function toggleCalmMode() { document.body.classList.toggle("dark-mode"); }

// Notifications
function simulateNotification(msg) {
  const notif = document.getElementById("notification");
  notif.textContent = msg;

  // Add random confetti emojis
  const emojis = ["🎉","💖","🌟","✨","🍀"];
  for(let i=0; i<3; i++){
    notif.textContent += " " + emojis[Math.floor(Math.random()*emojis.length)];
  }

  notif.classList.add("show");
  setTimeout(() => notif.classList.remove("show"), 3000);
}

