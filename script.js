let selectedQuestions =
  [...questions]
  .sort(() => Math.random() - 0.5)
  .slice(0, 10);

let current = 0;
let score = 0;

showQuestion();

function showQuestion() {

  const q = selectedQuestions[current];

  document.getElementById("question").textContent =
    `ëÊ${current + 1}ñ‚ ${q.question}`;

  document.getElementById("result").textContent = "";

  const choicesDiv =
    document.getElementById("choices");

  choicesDiv.innerHTML = "";

  q.choices.forEach((choice, index) => {

    const btn = document.createElement("button");

    btn.textContent = choice;

    btn.onclick = () => checkAnswer(index);

    choicesDiv.appendChild(btn);

    choicesDiv.appendChild(
      document.createElement("br")
    );
  });

  document.getElementById("next").style.display =
    "none";
}

function checkAnswer(index) {

  const q = selectedQuestions[current];

  if(index === q.answer) {
    document.getElementById("result")
      .textContent = "ÅZ ê≥â";
    score++;
  } else {
    document.getElementById("result")
      .textContent = "Å~ ïsê≥â";
  }

  document.getElementById("next").style.display =
    "block";
}

document.getElementById("next").onclick = () => {

  current++;

  if(current >= selectedQuestions.length) {

    document.body.innerHTML =
      `<h1>èIóπ</h1>
       <h2>${score}/10ì_</h2>`;

    return;
  }

  showQuestion();
};