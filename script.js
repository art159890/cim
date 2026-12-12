/* ===== script.js — звук, задания и тест ===== */

/* ---------- АУДИО: играем мелодии через браузер ---------- */

const NOTES = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23,
                G4: 392.00, A4: 440.00, B4: 493.88, C5: 523.25 };

let audioCtx = null;
function ctx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function playNote(freq, start, dur, volume) {
  const c = ctx();
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = "triangle";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(gain).connect(c.destination);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

function playSeq(seq, tempo, volume, offsetSec) {
  const c = ctx();
  const beat = tempo;
  let t = c.currentTime + (offsetSec || 0.08);
  seq.forEach(function (item) {
    playNote(NOTES[item.n], t, item.d * beat * 0.95, volume || 0.25);
    t += item.d * beat;
  });
}

/* бабочка-палиндром: до ми соль ми до */
const BUTTERFLY = [
  { n: "C4", d: 1 }, { n: "E4", d: 1 }, { n: "G4", d: 1 },
  { n: "E4", d: 1 }, { n: "C4", d: 1.5 }
];

/* восходящая мелодия: до ре ми фа */
const UP = [
  { n: "C4", d: 1 }, { n: "D4", d: 1 }, { n: "E4", d: 1 }, { n: "F4", d: 1.5 }
];

/* ракоход: фа ми ре до */
const RETRO = [
  { n: "F4", d: 1 }, { n: "E4", d: 1 }, { n: "D4", d: 1 }, { n: "C4", d: 1.5 }
];

/* инверсия: до си ля соль — движение вниз */
const INV = [
  { n: "C4", d: 1 }, { n: "B4", d: 1 }, { n: "A4", d: 1 }, { n: "G4", d: 1.5 }
];

/* тема крабового канона (упрощённо): до ми соль ля соль ми ре до ми соль */
const CRAB = [
  { n: "C4", d: 1 }, { n: "E4", d: 1 }, { n: "G4", d: 1 }, { n: "A4", d: 1 },
  { n: "G4", d: 1 }, { n: "E4", d: 1 }, { n: "D4", d: 1 }, { n: "C4", d: 1 },
  { n: "E4", d: 1 }, { n: "G4", d: 1.5 }
];

function retroOf(seq) { return seq.slice().reverse(); }
function invOf(seq) {
  /* отражение относительно до (C4) */
  const base = NOTES.C4;
  return seq.map(function (item) {
    const freq = 2 * base - NOTES[item.n];
    let best = "C4", diff = 1e9;
    for (const k in NOTES) {
      const d = Math.abs(NOTES[k] - freq);
      if (d < diff) { diff = d; best = k; }
    }
    return { n: best, d: item.d };
  });
}

const palA = [
  { n: "C4", d: 1 }, { n: "E4", d: 0.5 }, { n: "G4", d: 0.5 },
  { n: "A4", d: 1 }, { n: "G4", d: 0.5 }, { n: "E4", d: 0.5 }, { n: "C4", d: 1 }
];
const palB = [
  { n: "C4", d: 1 }, { n: "E4", d: 1 }, { n: "F4", d: 0.5 }, { n: "G4", d: 0.5 },
  { n: "A4", d: 1 }, { n: "F4", d: 1 }
];

const SOUNDS = {
  butterfly: function () { playSeq(BUTTERFLY, 0.42); },
  up:        function () { playSeq(UP, 0.42); },
  retro:     function () { playSeq(RETRO, 0.42); },
  inv:       function () { playSeq(INV, 0.42); },
  canon:     function () {
    const theme = [
      { n: "C4", d: 1 }, { n: "E4", d: 1 }, { n: "G4", d: 1 }, { n: "F4", d: 1 },
      { n: "E4", d: 1 }, { n: "D4", d: 1.5 }
    ];
    playSeq(theme, 0.45, 0.28);
    playSeq(theme, 0.45, 0.2, 1.35);
  },
  crab:      function () {
    playSeq(CRAB, 0.45, 0.28);
    playSeq(retroOf(CRAB), 0.45, 0.2, 0.45 * CRAB.reduce(function (s, i) { return s + i.d; }, 0));
  },
  palA:      function () { playSeq(palA, 0.45); },
  palB:      function () { playSeq(palB, 0.45); }
};

document.querySelectorAll(".btn-play").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const fn = SOUNDS[btn.dataset.sound];
    if (fn) fn();
  });
});

/* ---------- ЗАДАНИЯ: проверка ответов ---------- */

const palCorrect = Math.random() < 0.5 ? "a" : "b";

const TASKS = {
  1: { correct: "c",
       expl: "В инверсии все числа меняют знак: подъёмы становятся спусками, значит 1-2-3-5 превращается в -1 -2 -3 -5." },
  2: { correct: "b",
       expl: "«Шалаш» читается одинаково слева направо и справа налево — это словесный палиндром, как мелодия-ракоход." },
  3: { correct: "a",
       expl: "Канон — это пьеса, где голоса повторяют одну мелодию со сдвигом во времени, как эхо." },
  4: { correct: "3-4-2",
       expl: "Ракоход — чтение задом наперёд: 2-4-3 → 3-4-2." },
  5: { correct: palCorrect,
       expl: "Палиндром — та мелодия, которая звучит одинаково от начала к концу и от конца к началу. Слушай, где «склейка» краёв звучит естественно!" }
};

let solved = 0;
const scoreEl = document.getElementById("score");

document.querySelectorAll(".btn-check").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const id = btn.dataset.task;
    const task = TASKS[id];
    const box = document.querySelector('.task[data-task="' + id + '"]');
    const fb = box.querySelector(".feedback");

    if (id === "4") {
      const val = document.getElementById("t4").value.trim().replace(/\s/g, "");
      if (val === task.correct) { win(); }
      else { fail(); }
    } else {
      const checked = box.querySelector("input:checked");
      if (!checked) {
        fb.textContent = "Выбери вариант сначала!";
        fb.className = "feedback no";
        return;
      }
      if (checked.value === task.correct) { win(); }
      else { fail(); }
    }

    function win() {
      fb.textContent = "Верно! " + task.expl;
      fb.className = "feedback ok";
      if (!box.dataset.solved) {
        box.dataset.solved = "1";
        solved++;
        scoreEl.textContent = solved;
      }
    }
    function fail() {
      fb.textContent = "Не совсем. Подсказка: " + task.expl;
      fb.className = "feedback no";
    }
  });
});

/* ---------- ТЕСТ: 7 вопросов ---------- */

const QUIZ = [
  { q: "Что такое симметрия в музыке?",
    opts: ["Закономерность, при которой мелодия совпадает с собой после отражения или поворота",
           "Игра на пианино двумя руками",
           "Очень громкая музыка"],
    correct: 0,
    exp: "Симметрия — это правило повторения и отражения, как у бабочки или снежинки." },
  { q: "Как называется мелодия, прочитанная задом наперёд?",
    opts: ["Инверсия", "Ракоход", "Аккорд"],
    correct: 1,
    exp: "Ракоход («крабовый ход») — чтение мелодии справа налево." },
  { q: "Что делает инверсия с мелодией?",
    opts: ["Отражает её, как в зеркале: подъёмы становятся спусками",
           "Ускоряет её в два раза",
           "Делает тише"],
    correct: 0,
    exp: "Инверсия — отражение относительно «пола»: каждое движение меняет направление." },
  { q: "Кто написал крабовый канон в 1747 году?",
    opts: ["Моцарт", "Пахельбел", "Бах"],
    correct: 2,
    exp: "Иоганн Себастьян Бах — в «Музыкальном приношении»." },
  { q: "Мелодия 1-3-5-3-1 — это палиндром?",
    opts: ["Да", "Нет", "Это не мелодия"],
    correct: 0,
    exp: "Да! Числа читаются одинаково в обе стороны, значит и мелодия симметрична." },
  { q: "Что такое канон?",
    opts: ["Пьеса, где голоса повторяют мелодию со сдвигом, как эхо",
           "Музыкальный инструмент",
           "Название ноты"],
    correct: 0,
    exp: "Канон — голоса догоняют друг друга со сдвигом во времени." },
  { q: "Какой композитор XX века строил музыку на симметричных сериях из 12 нот?",
    opts: ["Шёнберг", "Чайковский", "Прокофьев"],
    correct: 0,
    exp: "Арнольд Шёнберг — автор додекафонной техники с сериями из 12 нот." }
];

const quizBox = document.getElementById("quiz-box");

QUIZ.forEach(function (item, i) {
  const div = document.createElement("div");
  div.className = "q";
  let html = '<p class="q-text">' + (i + 1) + ". " + item.q + "</p>";
  item.opts.forEach(function (opt, j) {
    html += '<label><input type="radio" name="q' + i + '" value="' + j + '"> ' + opt + "</label>";
  });
  html += '<div class="exp" id="exp' + i + '"></div>';
  div.innerHTML = html;
  quizBox.appendChild(div);
});

document.getElementById("quiz-submit").addEventListener("click", function () {
  let score = 0;
  QUIZ.forEach(function (item, i) {
    const checked = document.querySelector('input[name="q' + i + '"]:checked');
    const exp = document.getElementById("exp" + i);
    if (checked && Number(checked.value) === item.correct) {
      score++;
      exp.textContent = "Верно! " + item.exp;
      exp.style.color = "#6fd39a";
    } else {
      exp.textContent = "Правильный ответ: " + item.opts[item.correct] + ". " + item.exp;
      exp.style.color = "#e07a7a";
    }
  });
  let word;
  if (score === 7) word = "Блестяще! Ты настоящий композитор-математик!";
  else if (score >= 5) word = "Отлично! Ты хорошо понял тему.";
  else if (score >= 3) word = "Неплохо, но стоит перечитать разделы 3-5.";
  else word = "Попробуй пройти урок ещё раз — и всё получится!";
  document.getElementById("quiz-result").textContent =
    "Твой результат: " + score + " из 7. " + word;
});

/* ---------- Появление разделов при прокрутке ---------- */

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) e.target.classList.add("visible");
  });
}, { threshold: 0.08 });

document.querySelectorAll(".reveal").forEach(function (el) { observer.observe(el); });
