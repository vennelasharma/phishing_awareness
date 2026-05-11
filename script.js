const quizData = [
  {
    q: "Du får en e-post fra «support@bank-secure-verify.com» som ber deg bekrefte bankdetaljer innen 24 timer. Er dette sannsynlig phishing?",
    choices: ["Ja, dette er phishing", "Nei, det ser trygt ut"],
    correct: 0,
    explain:
      "Riktig. Uventet tidsfrist og et domene som ligner, men ikke er det offisielle bankdomenet, er klassiske phishing-signaler. Ingen seriøs bank ber deg bekrefte detaljer via en lenke i e-post.",
  },
  {
    q: "En e-post fra en kollega inneholder et Word-dokument med melding om at du må aktivere makroer for å se innholdet. Hva gjør du?",
    choices: [
      "Aktiverer makroer for å lese dokumentet",
      "Ikke aktiverer — og kontakter kollegaen direkte",
    ],
    correct: 1,
    explain:
      "Riktig. Makroer kan kjøre skjult kode på maskinen din. Ring eller skriv til kollegaen via en annen kanal (f.eks. Teams eller telefon) for å bekrefte at de faktisk sendte det.",
  },
  {
    q: "Lenken i en e-post ser slik ut når du holder musepekeren over den: «https://paypal-login.verify-accounts.ru/secure». Hva er det riktige å gjøre?",
    choices: [
      "Gå til tjenestens offisielle side manuelt i nettleseren",
      "Klikker lenken — det ser offisielt nok ut",
    ],
    correct: 0,
    explain:
      "Riktig. Det faktiske domenet er «verify-accounts.ru», ikke paypal.com. Gå alltid direkte til den offisielle nettsiden ved å skrive inn adressen selv eller bruke en bokmerket lenke.",
  },
];

const quizContainer = document.getElementById("quiz-container");
const resultBox = document.getElementById("quiz-result");
const resultText = document.getElementById("result-text");

let score = 0;
let answered = 0;

function renderQuiz() {
  quizContainer.innerHTML = "";
  score = 0;
  answered = 0;
  resultBox.hidden = true;

  quizData.forEach((item, idx) => {
    const qWrap = document.createElement("div");
    qWrap.className = "question";
    qWrap.innerHTML = `<p><strong>${idx + 1}/${quizData.length}.</strong> ${item.q}</p>`;

    item.choices.forEach((choice, cIdx) => {
      const btn = document.createElement("button");
      btn.className = "choice";
      btn.textContent = choice;
      btn.addEventListener("click", () => handleAnswer(idx, cIdx, btn, qWrap));
      qWrap.appendChild(btn);
    });

    quizContainer.appendChild(qWrap);
  });
}

function handleAnswer(qIdx, choiceIdx, btn, parent) {
  const q = quizData[qIdx];
  const buttons = parent.querySelectorAll(".choice");
  buttons.forEach((b) => (b.disabled = true));

  answered++;

  if (choiceIdx === q.correct) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
    buttons[q.correct].classList.add("correct");
  }

  const expl = document.createElement("div");
  expl.className = "explain";
  expl.textContent = q.explain;
  parent.appendChild(expl);

  if (answered === quizData.length) showResult();
}

function showResult() {
  resultBox.hidden = false;
  const pct = Math.round((score / quizData.length) * 100);
  let msg;
  if (score === quizData.length) {
    msg = `Perfekt! ${score} av ${quizData.length} riktige. Du vet hva du skal se etter. 🎉`;
  } else if (score >= quizData.length - 1) {
    msg = `Bra jobbet! ${score} av ${quizData.length} riktige. Les forklaringene ovenfor for det du gikk glipp av.`;
  } else {
    msg = `${score} av ${quizData.length} riktige. Les gjerne forklaringene — de gir gode tips til hva å passe på.`;
  }
  resultText.textContent = msg;
  resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

document.getElementById("quiz-restart")?.addEventListener("click", renderQuiz);

renderQuiz();
