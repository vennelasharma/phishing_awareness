// quiz-data (enkle eksempler)
const quizData = [
  {
    q: "Du får en e-post fra 'support@bank-secure.com' som ber deg bekrefte bankdetaljer innen 24 timer. Er dette sannsynlig phishing?",
    choices: ["Ja", "Nei"],
    correct: 0,
    explain:
      "Uventet krav om umiddelbar handling og ukjent eller litt avvikende avsenderdomene er klassiske phishing-signaler.",
  },
  {
    q: "E-post fra en kollega inneholder et dokument som ber deg aktivere makroer for å lese det. Er dette trygt?",
    choices: ["Nei, ikke aktiver makroer", "Ja, aktiver for å se innholdet"],
    correct: 0,
    explain:
      "Makroer kan kjøre ondsinnet kode. Bekreft med avsender via annen kanal før du aktiverer.",
  },
  {
    q: "Lenken i e-posten viser en URL som ikke matcher tjenestens offisielle domene. Hva gjør du?",
    choices: [
      "Klikker lenken og logger inn",
      "Går til tjenestens offisielle side og logger inn der",
    ],
    correct: 1,
    explain:
      "Gå alltid direkte til tjenestens offisielle side. Ikke logg inn via lenker fra e-post.",
  },
];

// bygg quizen
const quizContainer = document.getElementById("quiz-container");
const resultBox = document.getElementById("quiz-result");
const resultText = document.getElementById("result-text");

function renderQuiz() {
  quizContainer.innerHTML = "";
  quizData.forEach((item, idx) => {
    const qWrap = document.createElement("div");
    qWrap.className = "question";
    qWrap.innerHTML = `<p><strong>${idx + 1}.</strong> ${item.q}</p>`;
    item.choices.forEach((choice, cIdx) => {
      const btn = document.createElement("button");
      btn.className = "choice";
      btn.textContent = choice;
      btn.addEventListener("click", () => handleAnswer(idx, cIdx, btn));
      qWrap.appendChild(btn);
    });
    quizContainer.appendChild(qWrap);
  });
}

let score = 0;
let answered = 0;

function handleAnswer(qIdx, choiceIdx, btn) {
  const q = quizData[qIdx];
  // disable all choices for this question
  const parent = btn.parentElement;
  const buttons = parent.querySelectorAll(".choice");
  buttons.forEach((b) => (b.disabled = true));
  answered++;
  if (choiceIdx === q.correct) {
    btn.classList.add("selected");
    btn.style.background = "linear-gradient(90deg,#44d844,#0f0)";
    score++;
  } else {
    btn.style.background = "#6b1f1f";
    // mark correct
    buttons[q.correct].style.outline = "3px solid rgba(79,255,79,0.12)";
  }
  // show explanation
  const expl = document.createElement("div");
  expl.className = "explain";
  expl.style.marginTop = ".6rem";
  expl.style.color = "#cfcfcf";
  expl.textContent = q.explain;
  parent.appendChild(expl);

  // if finished, show result
  if (answered === quizData.length) showResult();
}

function showResult() {
  resultBox.hidden = false;
  resultText.textContent = `Du fikk ${score} av ${quizData.length} riktige. Bra jobbet! Les forklaringene for å lære mer.`;
}

document.getElementById("quiz-restart")?.addEventListener("click", () => {
  score = 0;
  answered = 0;
  resultBox.hidden = true;
  renderQuiz();
});

// init
renderQuiz();
