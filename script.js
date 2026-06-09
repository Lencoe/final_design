const data = [
  {
    category: "Reaction",
    score: 80,
    icon: "./assets/images/icon-reaction.svg",
    class: "reaction"
  },
  {
    category: "Memory",
    score: 92,
    icon: "./assets/images/icon-memory.svg",
    class: "memory"
  },
  {
    category: "Verbal",
    score: 61,
    icon: "./assets/images/icon-verbal.svg",
    class: "verbal"
  },
  {
    category: "Visual",
    score: 73,
    icon: "./assets/images/icon-visual.svg",
    class: "visual"
  }
];

const container = document.getElementById("summary-container");
const scoreEl = document.getElementById("score");
const ratingEl = document.getElementById("rating");

let total = 0;

/* BUILD SUMMARY */
data.forEach(item => {
  total += item.score;

  const div = document.createElement("div");
  div.className = `item ${item.class}`;

  div.innerHTML = `
    <div class="left">
      <img src="${item.icon}" />
      <span>${item.category}</span>
    </div>

    <div class="score">
      ${item.score} <span>/ 100</span>
    </div>
  `;

  container.appendChild(div);
});

/* AVERAGE */
const avg = Math.round(total / data.length);

/* ANIMATE SCORE */
let count = 0;

const timer = setInterval(() => {
  count++;
  scoreEl.textContent = count;

  if(count >= avg){
    clearInterval(timer);
  }
}, 20);

/* RATING */
if(avg >= 80) ratingEl.textContent = "Excellent";
else if(avg >= 70) ratingEl.textContent = "Great";
else if(avg >= 60) ratingEl.textContent = "Good";
else ratingEl.textContent = "Keep Practicing";

/* BUTTON */
document.getElementById("btn").addEventListener("click", () => {
  alert("Continue clicked!");
});