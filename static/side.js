function setupExamples() {
  const controls = document.querySelector(".controls");
  const position = controls.querySelector(".position");
  const [prev, next] = controls.querySelectorAll("button");
  const words = document.querySelector(".words");
  const choices = [...words.querySelectorAll("button")];
  const examples = choices.map(button => document.getElementById(button.getAttribute("aria-controls")));
  let current = 0;

  function show(index) {
    current = (index + choices.length) % choices.length;
    choices.forEach((choice, i) => {
      choice.setAttribute("aria-pressed", String(i === current));
      examples[i].hidden = i !== current;
    });
    position.textContent = String(current + 1).padStart(2, "0") + " / " + choices.length;
  }

  choices.forEach((choice, i) => choice.addEventListener("click", () => show(i)));
  prev.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));
  show(0);
  controls.hidden = words.hidden = false;
}

function setupQuiz() {
  const questions = [...document.querySelectorAll(".question")];
  const result = document.querySelector(".result");
  const next = document.querySelector(".next");
  let current = 0;
  let score = 0;

  function showQuestion(index) {
    current = index;
    const question = questions[index];
    const solution = question.querySelector(".solution");
    solution.hidden = true;
    question.querySelectorAll("button").forEach(button => {
      button.disabled = false;
      button.classList.remove("correct", "incorrect");
    });
    question.hidden = false;
    next.querySelector("span").textContent = index === questions.length - 1 ? "Se resultatet" : "Neste spørsmål";
  }

  for (const question of questions) {
    question.hidden = true;
    const answers = question.querySelector(".answers");
    const solution = question.querySelector(".solution");
    const answer = solution.querySelector("strong").textContent;
    const status = solution.querySelector(".feedback");
    answers.hidden = false;
    question.querySelector("details").replaceWith(solution);
    const buttons = [...answers.querySelectorAll("button")];
    const correct = buttons.find(button => button.textContent === answer);

    for (const button of buttons) {
      button.addEventListener("click", () => {
        const right = button === correct;
        if (right) score++;
        buttons.forEach(option => { option.disabled = true; });
        correct.classList.add("correct");
        if (!right) button.classList.add("incorrect");
        status.textContent = right ? "Helt riktig!" : "Ikke helt.";
        solution.hidden = next.hidden = false;
        next.setAttribute("aria-describedby", solution.id);
        next.focus();
      });
    }
  }

  next.addEventListener("click", () => {
    next.removeAttribute("aria-describedby");
    if (!result.hidden) {
      score = 0;
      result.hidden = true;
      showQuestion(0);
    } else {
      questions[current].hidden = true;
      if (current === questions.length - 1) {
        result.querySelector("h3").textContent = score + " av " + questions.length + " riktige";
        result.querySelector("p").textContent = score === questions.length
          ? "Du er herved fritatt fra neste møte i klarspråkgruppa."
          : "Etter en samlet vurdering anbefaler vi en ny runde. Uten å sette ned et utvalg.";
        result.hidden = false;
        next.querySelector("span").textContent = "Prøv igjen";
        result.querySelector("h3").focus();
        return;
      }
      showQuestion(current + 1);
    }
    next.hidden = true;
    questions[current].querySelector("h3").focus();
  });

  showQuestion(0);
}

setupExamples();
setupQuiz();
