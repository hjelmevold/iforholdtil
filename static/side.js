function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
}

function spinOpeningComic(toggle, previews) {
  if (!previews.length || !toggle.animate || navigator.connection?.saveData ||
      matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Behold det uttrukne bildet i knappen under den midlertidige rullen.
  const reel = document.createElement("span");
  reel.className = "comic-reel";
  reel.setAttribute("aria-hidden", "true");
  const frames = [toggle.firstElementChild, ...previews];
  for (const frame of frames) reel.append(frame.cloneNode());
  const start = `translateY(-${(frames.length - 1) * 100}%)`;
  reel.style.transform = start;
  toggle.append(reel);

  // Ikke start et forsinket spinn hvis bildene laster sakte.
  const deadline = setTimeout(stop, 450);
  function stop() {
    clearTimeout(deadline);
    toggle.removeEventListener("pointerdown", stop);
    toggle.removeEventListener("click", stop);
    reel.remove();
  }
  toggle.addEventListener("pointerdown", stop);
  toggle.addEventListener("click", stop);
  Promise.all([...reel.children].map(image => image.decode())).then(() => {
    if (!reel.isConnected) return;
    clearTimeout(deadline);
    const spin = reel.animate([
      { transform: start, easing: "cubic-bezier(.25,.56,.62,1)" },
      { transform: "translateY(1.8%)", offset: .86, easing: "ease-out" },
      { transform: "translateY(-.4%)", offset: .95 },
      { transform: "translateY(0)" },
    ], { duration: 780, fill: "forwards" });
    spin.onfinish = stop;
  }, stop);
}

function setupComic() {
  const comic = document.querySelector(".comic");
  const images = comic.querySelector("#regular-comics").content.children;
  const reward = comic.querySelector("#sos-comic").content.firstElementChild.cloneNode();
  const toggle = comic.querySelector(".comic-toggle");
  const signal = comic.querySelector("#signal");
  const status = comic.querySelector('[role="status"]');
  const code = signal.dataset.code;
  const holdMs = 320;
  const idleMs = 1500;
  let progress = 0;
  let press = null;
  let pressedImage;
  let closeTimer;
  let remaining = [];
  let previous;

  function showNextComic() {
    if (!remaining.length) {
      remaining = [...images];
      shuffle(remaining);
      // Unngå samme tegning på begge sider av rundeskiftet.
      const last = remaining.length - 1;
      if (last > 0 && remaining[last] === previous) {
        const other = Math.floor(Math.random() * last);
        [remaining[last], remaining[other]] = [remaining[other], remaining[last]];
      }
    }
    previous = remaining.pop();
    toggle.replaceChildren(previous.cloneNode());
  }

  showNextComic();
  toggle.hidden = false;
  spinOpeningComic(toggle, remaining);
  for (const symbol of code) {
    const mark = document.createElement("span");
    if (symbol === "-") mark.className = "dash";
    signal.append(mark);
  }

  function cancelPress() {
    if (!press) return;
    clearTimeout(press.timer);
    signal.classList.remove("holding");
    press = null;
  }

  function cancelClose() {
    clearTimeout(closeTimer);
    signal.classList.remove("fading");
  }

  function closeAfter(delay) {
    closeTimer = setTimeout(() => {
      if (progress === code.length) {
        if (document.activeElement === signal) toggle.focus({ preventScroll: true });
      } else if (comic.contains(document.activeElement)) {
        document.activeElement.blur();
      }
      setOpen(false);
    }, delay);
  }

  function fadeOut() {
    progress = 0;
    signal.classList.add("fading");
    closeAfter(180);
  }

  function setOpen(open) {
    cancelClose();
    cancelPress();
    progress = 0;
    signal.style.removeProperty("--progress");
    signal.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    if (open) {
      signal.focus({ preventScroll: true });
      enter(".");
    } else {
      status.textContent = "";
    }
  }

  function enter(symbol) {
    if (signal.hidden || progress === code.length) return;
    cancelClose();
    if (symbol !== code[progress]) {
      status.textContent = "Prøv igjen.";
      fadeOut();
      return;
    }
    progress++;
    signal.style.setProperty("--progress", progress / code.length);
    status.textContent = `${progress} av ${code.length}`;
    if (progress === code.length) {
      toggle.replaceChildren(reward);
      status.textContent = `SOS! ${reward.alt}`;
      closeAfter(550);
    } else {
      closeTimer = setTimeout(fadeOut, idleMs);
    }
  }

  function begin(id) {
    if (press || progress === code.length) return;
    cancelClose();
    if (!progress) signal.style.removeProperty("--progress");
    const timer = setTimeout(() => signal.classList.add("holding"), holdMs);
    press = { id, timer, start: performance.now() };
  }

  function finish(id) {
    if (press?.id !== id) return;
    const duration = performance.now() - press.start;
    cancelPress();
    enter(duration >= holdMs ? "-" : ".");
  }

  function abortPress() {
    if (!press) return;
    cancelPress();
    fadeOut();
  }

  toggle.addEventListener("pointerdown", () => {
    pressedImage = toggle.firstElementChild;
  });
  toggle.addEventListener("click", event => {
    // Siste prikk bytter bilde på pointerup, før samme trykk utløser click.
    if (event.detail && pressedImage !== toggle.firstElementChild) return;
    if (toggle.firstElementChild === reward) {
      setOpen(false);
      showNextComic();
    } else if (signal.hidden) {
      setOpen(true);
    }
  });
  document.addEventListener("click", event => {
    if (!signal.hidden && !comic.contains(event.target)) setOpen(false);
  });
  for (const target of [toggle, signal]) {
    target.addEventListener("pointerdown", event => {
      if (signal.hidden || !event.isPrimary || event.button !== 0) return;
      target.setPointerCapture(event.pointerId);
      begin(event.pointerId);
    });
    target.addEventListener("pointerup", event => finish(event.pointerId));
    target.addEventListener("lostpointercapture", abortPress);
    target.addEventListener("pointercancel", abortPress);
    target.addEventListener("contextmenu", event => {
      if (!signal.hidden) event.preventDefault();
    });
  }
  comic.addEventListener("focusout", () => {
    if (typeof press?.id === "string") abortPress();
  });
  comic.addEventListener("keydown", event => {
    if (signal.hidden || toggle.firstElementChild === reward) return;
    if (![" ", "Enter", ".", "-", "Escape"].includes(event.key)) return;
    event.preventDefault();
    if (event.repeat) return;
    if (event.key === "Escape") {
      setOpen(false);
      toggle.focus();
    } else if (event.key === "." || event.key === "-") {
      if (!press) enter(event.key);
    } else {
      begin(event.key);
    }
  });
  comic.addEventListener("keyup", event => finish(event.key));
}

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

  function startRound() {
    score = 0;
    result.hidden = true;
    shuffle(questions);
    showQuestion(0);
  }

  function showQuestion(index) {
    current = index;
    const question = questions[index];
    const variants = JSON.parse(question.querySelector("script").textContent);
    const choices = variants.filter(item => item.text !== question.dataset.previous);
    const variant = pick(choices);
    question.dataset.previous = variant.text;
    question.querySelector("h3").textContent = variant.text;
    question.querySelector(".solution strong").textContent = variant.answer;
    question.querySelector(".solution span").textContent = variant.reason;
    question.querySelector(".count").textContent = `Spørsmål ${index + 1} av ${questions.length}`;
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
    const answer = solution.querySelector("strong");
    const status = solution.querySelector(".feedback");
    answers.hidden = false;
    question.querySelector("details").replaceWith(solution);
    const buttons = [...answers.querySelectorAll("button")];

    for (const button of buttons) {
      button.addEventListener("click", () => {
        const correct = buttons.find(option => option.textContent === answer.textContent);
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
      startRound();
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

  startRound();
}

setupComic();
setupExamples();
setupQuiz();
