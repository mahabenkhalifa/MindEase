const slides = [
  {title: "Depression", description: "Persistent sadness, low energy, loss of interest.", color: "#a393eb"},
  {title: "Anxiety", description: "Excessive worry, tension, fear of future events.", color: "#f5c7f7"},
  {title: "Stress", description: "Pressure, overwhelm, physical and mental strain.", color: "#5e63b6"},
  {title: "Burnout", description: "Emotional and physical exhaustion from prolonged stress.", color: "#f59e0b"}
];

let index = 0;

function changeSlide() {
  const card = document.getElementById("sliderCard");
  card.style.backgroundColor = slides[index].color;
  document.getElementById("sliderTitle").textContent = slides[index].title;
  document.getElementById("sliderDescription").textContent = slides[index].description;
  index = (index + 1) % slides.length;
}

changeSlide();
setInterval(changeSlide, 15000);
