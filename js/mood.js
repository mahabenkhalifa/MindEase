function openMood() {
  const moods = [
    "You seem happy 😊 Keep going!",
    "You feel okay 😌 Take care of yourself.",
    "You feel stressed 😟 Try to relax.",
    "You feel sad 💙 It's okay to ask for help."
  ];

  const randomMood = moods[Math.floor(Math.random() * moods.length)];
  document.getElementById("moodResult").textContent = randomMood;
}
