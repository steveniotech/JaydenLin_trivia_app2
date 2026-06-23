let ans = [
  document.getElementById("ag1"),
  document.getElementById("ag2"),
  document.getElementById("ag3"),
  document.getElementById("ag4"),
];
let qu = document.getElementById("question");
let ansgrid = document.getElementById("ansgrid");
let cgselect = document.getElementById("categorySelect");
let ogm = document.getElementById("otherGameModes");
let playButton = document.getElementById("play");
let score = document.getElementById("score");
let tl = document.getElementById("timeLeft");
let ansParents = [
  ans[0].parentElement,
  ans[1].parentElement,
  ans[2].parentElement,
  ans[3].parentElement,
];
async function fade(elements, duration = 2.5, upd = 0.05, start = 1, end = 0) {
  elements.forEach((ele) => {
    ele.style.opacity = start;
  });
  let tick = (start - end) * (upd / duration);
  console.log(tick);
  for (let ind = 0; ind < duration / upd; ind++) {
    console.log("Running");
    elements.forEach((ele) => {
      ele.style.opacity -= tick;
    });
    await new Promise((res) => setTimeout(res, upd * 1000));
  }
  elements.forEach((ele) => {
    ele.style.opacity = end;
  });
  return "done";
}
async function sendNotify(msg, duration = 2.5) {
  let percent = 50;
  let newNotification = document.createElement("p");
  newNotification.innerText = msg;
  newNotification.className = "notification";
  newNotification.style.opacity = 1;
  newNotification.style.top = `${percent}%`;
  newNotification.style.left = "35%";
  newNotification.style.right = "35%";
  document.getElementById("body").appendChild(newNotification);
  let opacitySmooth = setInterval(() => {
    percent -= 50 / (60 * duration);
    newNotification.style.top = `${percent}%`;
    newNotification.style.opacity = percent / 50;
    console.log("still running");
  }, 1000 / 60);
  await new Promise((res) => setTimeout(res, duration * 1000));
  newNotification.remove();
  clearInterval(opacitySmooth);
}
function updateAnswerGrid(answers) {
  console.log(answers);
  ans[1].style.visibility = "visible";
  ans[0].style.visibility = "visible";
  if (answers.length <= 2) {
    ans[2].style.visibility = "hidden";
    ans[3].style.visibility = "hidden";
  } else {
    ans[2].style.visibility = "visible";
    ans[3].style.visibility = "visible";
  }
  ans.forEach((v, i) => {
    v.style.backgroundColor = "";
  });
  answers.forEach((answerText, answerIndex) => {
    // assume answerText is already readable
    ans[answerIndex].innerText = answerText;
  });
}
function getDifficulty() {
  return ogm.value;
}
function getCategory() {
  return cgselect.value;
}
function upd(v, type) {
  switch (type) {
    case "q":
    case "question":
      qu.innerText = v;
      break;
    case "tl":
    case "timeLeft":
      tl.innerText = "Time Left: " + v.toFixed(2) + "s";
  }
}
function displayAnswers(answeredQuestions, score, highscore) {
  document.getElementById("win").style.display = "block";
  (async () => {
    for (var ticker = 1; ticker <= 100; ticker++) {
      await new Promise((res) => setTimeout(res, 10));
      document.getElementById("winsc").innerHTML = `Score: <b>${(score*ticker/100).toFixed(2)}</b>`
    }
  })();

  document.getElementById("winhsc").innerHTML =
    `High Score: <b>${highscore}</b>`;
  answeredQuestions.forEach((answer) => {
    let d1 = document.createElement("div"); // wrapper
    let t1 = document.createElement("h2"); // question goes here
    let t2 = document.createElement("h3"); // your answer goes here
    let t3 = document.createElement("h3"); // correct answer goes here
    t1.innerText = `Question ${answer.qi}: ${answer.q}`;
    t2.innerText = `Your answer: ${answer.pa}`;
    t3.innerText = `Correct answer: ${answer.ca}`;
    d1.append(t1, t2, t3);
    document.getElementById("allAnswers").append(d1);
  });
}
function updateScore(sc) {
  document.getElementById("score").innerHTML = `Score: <b>${sc.toFixed(2)}</b>`;
}
let dom = {
  fade: fade,
  notify: sendNotify,
  updateAnswerGrid: updateAnswerGrid,
  uag: updateAnswerGrid,
  difficulty: getDifficulty,
  diff: getDifficulty,
  getDifficulty: getDifficulty,
  category: getCategory,
  cat: getCategory,
  getCategory: getCategory,
  update: upd,
  da: displayAnswers,
  displayAnswers: displayAnswers,
  updateScore: updateScore,
  pb: playButton,
  ans: ans,
  tl: tl,
  sc: score,
};
export { dom };
