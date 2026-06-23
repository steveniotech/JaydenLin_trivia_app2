import { dom } from "./dom.js";
import { logic } from "./logic.js";
let currentQuestion = null;
let answered = false;
let timer = 15;
let canDisplayNext = true;
let started = false;
let score = 0;
let finished = true;
setInterval(() => {
  if (started) {
    timer = Math.max(timer - 1 / 60, 0);
    dom.tl.innerText = timer.toFixed(2) + "s";
  }
}, 1000 / 60);
dom.pb.addEventListener("click", async () => {
  if (!canDisplayNext) {
    return;
  }
  if (logic.qc().length <= 1 || !logic.cq()) {
    if (finished) {
      await logic.fetchQuestions();
      document.getElementById("win").style.display = "none";
      finished = false;
    } else {
      finished = true;
      let highscore = localStorage.getItem("HighScore_trivia");
      console.log(highscore);
      if (!highscore) {
        highscore = 0;
      }
      if (score > highscore) {
        highscore = score;
        localStorage.setItem("HighScore_trivia", score);
      }
      logic.daq(score,highscore);
      logic.caq();
      score = 0;
      return;
    }
  }
  if (answered) {
    logic.decq();
    answered = false;
  }
  started = true;
  currentQuestion = logic.cq();
  logic.dcq();
  dom.pb.innerText = "Next";
  canDisplayNext = false;
});
dom.ans.forEach((v, i) => {
  v.addEventListener("click", () => {
    if (answered || !logic.cq()) {
      return;
    }
    answered = true;
    let addScore = logic.acq(v.innerText, 15 - timer);
    score += addScore;
    dom.notify("Score added. +" + addScore.toFixed(2), 2);
    dom.updateScore(score);
    canDisplayNext = true;
    timer = 15;
    started = false;
  });
});
