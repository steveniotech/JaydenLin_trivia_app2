import { dom } from "./dom.js";
let questionCache = [];
let answeredQuestions = [];
let questionNumber = 0;
class Question {
  #correctAnswer;
  #answers;
  constructor(answers, correctAnswer, question) {
    this.#answers = answers;
    this.#correctAnswer = correctAnswer;
    this.answerAmount = answers.length;
    this.question = question;
  }
  validateAnswer(answer) {
    if (answer == this.#correctAnswer) {
      return true;
    } else {
      return false;
    }
  }
  getCorrectAnswer() {
    return this.#correctAnswer;
  }
  getAnswers() {
    return this.#answers;
  }
}
class Answer {
  constructor(playerAnswer, correctAnswer, question, questionindex) {
    this.pa = playerAnswer;
    this.ca = correctAnswer;
    this.q = question;
    this.qi = questionindex;
  }
}
function shuffle(array) {
  let n = array.length;
  while (n > 1) {
    const randomIndex = Math.floor(Math.random() * n);
    n--;
    [array[n], array[randomIndex]] = [array[randomIndex], array[n]];
  }
  return array;
}
async function fetchQuestions() {
  let category = dom.getCategory();
  let difficulty = dom.getDifficulty();
  let base = `https://opentdb.com/api.php?amount=10&encode=base64&difficulty=${difficulty}`;
  let addon1 = `&category=${category}`;
  console.log(category == "any", category != "any");
  if (category != "any") {
    base = base + addon1;
  }
  console.log(base);
  let res = await fetch(base);
  let q = await res.json();
  console.log(q.results);
  q.results.forEach((element) => {
    let totalAnswers = [];
    element.incorrect_answers.forEach((an) => {
      totalAnswers.push(atob(an));
    });
    let question = element.question;
    let ca = atob(element.correct_answer);
    totalAnswers.push(ca);
    totalAnswers = shuffle(totalAnswers);
    questionCache.push(new Question(totalAnswers, ca, atob(question)));
  });
}
function getQuestionCache() {
  return questionCache;
}
function getCurrentQuestion() {
  if (questionCache.length == 0) {
    return false;
  }
  return questionCache[0];
}
function calculateScore(t) {
  let difficulty = dom.getDifficulty();
  let base = 1000;
  let pow = 0;
  switch (difficulty) {
    case "hard":
      pow = 0.5;
      break;
    case "normal":
      pow = 0.3;
      break;
    case "easy":
      pow = 0.15;
      break;
  }
  if (t >= 15) {
    return 0;
  }
  return base / (t + 1) ** pow;
}
function displayCurrentQuestion() {
  questionNumber++;
  let cq = getCurrentQuestion();
  dom.uag(cq.getAnswers());
  dom.update(cq.question, "q");
}
function deleteCurrentQuestion() {
  questionCache.splice(0, 1);
}
function answerCurrentQuestion(answer, t) {
  let correct = getCurrentQuestion().validateAnswer(answer);
  dom.ans.forEach((j, k) => {
    let correct2 = getCurrentQuestion().validateAnswer(j.innerText);
    if (correct2) {
      j.style.backgroundColor = "rgb(30,255,30)";
    } else {
      j.style.backgroundColor = "rgb(255,30,30)";
    }
  });
  answeredQuestions.push(
    new Answer(
      answer,
      getCurrentQuestion().getCorrectAnswer(),
      getCurrentQuestion().question,
      questionNumber,
    ),
  );
  if (correct) {
    return calculateScore(t);
  }

  return 0;
}
function clearAnsweredQuestions() {
  answeredQuestions = [];
}
function getAnsweredQuestions() {
  return answeredQuestions;
}
function displayAnsweredQuestions(score,highscore) {
  dom.da(answeredQuestions,score,highscore);
}
let logic = {
  fetchQuestions: fetchQuestions,
  shuffle: shuffle,
  qc: getQuestionCache,
  cq: getCurrentQuestion,
  dcq: displayCurrentQuestion,
  cs: calculateScore,
  decq: deleteCurrentQuestion,
  acq: answerCurrentQuestion,
  caq: clearAnsweredQuestions,
  gaq: getAnsweredQuestions,
  daq: displayAnsweredQuestions,
  Answer: Answer,
  Question: Question,
};
export { logic };
