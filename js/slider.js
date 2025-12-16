const slides = [
  {
    title: "Depression",
    description: "Depression is more than sadness. It affects emotions, thoughts, and daily life.",
    image: "assets/images/depression.png"
  },
  {
    title: "Anxiety",
    description: "Anxiety causes excessive worry, fear, and physical tension.",
    image: "assets/images/anxiety.png"
  },
  {
    title: "Stress",
    description: "Stress is the body's reaction to pressure and overwhelming situations.",
    image: "assets/images/stress.png"
  },
  {
    title: "Burnout",
    description: "Burnout is emotional and physical exhaustion caused by prolonged stress.",
    image: "assets/images/burnout.png"
  }
];

let index = 0;

function changeSlide() {
  document.getElementById("sliderTitle").textContent = slides[index].title;
  document.getElementById("sliderDescription").textContent = slides[index].description;
  document.getElementById("sliderImage").src = slides[index].image;

  index = (index + 1) % slides.length;
}

setInterval(changeSlide, 15000);
