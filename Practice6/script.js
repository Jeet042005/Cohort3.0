const main = document.querySelector("main");
const box = document.querySelector(".box");
const start = document.querySelector("button");
const timer = document.querySelector("#timer");
const scoree = document.querySelector("#score");
const overlay = document.querySelector(".overlay");
const finalScore = document.querySelector("#final-score");
const restart = document.querySelector("#restart-button");

let time = 0;
let id = null;
let score = 0;
let finalScoreValue = 0;

function randomFunction() {
  box.style.display = "block";
  const rY = Math.floor(Math.random() * (main.clientHeight - box.offsetHeight));
  const rX = Math.floor(Math.random() * (main.clientWidth - box.offsetWidth));

  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  box.style.top = `${rY}px`;
  box.style.left = `${rX}px`;
  box.style.backgroundColor = `rgb(${r} , ${g} , ${b})`;
}

start.addEventListener("click", () => {
  if (id !== null) {
    return;
  }

  id = setInterval(() => {
    randomFunction();

    time += 1;
    timer.textContent = time;
  }, 1000);

  setTimeout(() => {
    clearInterval(id);
    overlay.style.display = "flex";

    box.style.display = "none";
    id = null;
    finalScoreValue = score;
    score = 0;
    time = 0;
    scoree.textContent = score;
    timer.textContent = time;
    finalScore.textContent = finalScoreValue;
  }, 11000);
});

box.addEventListener("click", () => {
  score += 1;
  console.log(score);
  scoree.textContent = score;
});

restart.addEventListener("click", () => {
  overlay.style.display = "none";
});
