// Вступительный экран
const интро = document.getElementById("интро");
document.getElementById("начать").addEventListener("click", () => {
  интро.classList.add("скрыто");
});

// Световой блик за мышкой
document.addEventListener("mousemove", (событие) => {
  document.documentElement.style.setProperty("--мышь-x", событие.clientX + "px");
  document.documentElement.style.setProperty("--мышь-y", событие.clientY + "px");
});

// Полоса прогресса
const полоса = document.getElementById("полоса");
function обновитьПрогресс() {
  const весь = document.documentElement.scrollHeight - window.innerHeight;
  полоса.style.width = (window.scrollY / весь * 100) + "%";
}
window.addEventListener("scroll", обновитьПрогресс);

// Появление разделов
const наблюдатель = new IntersectionObserver((записи) => {
  записи.forEach((запись) => {
    if (запись.isIntersecting) запись.target.classList.add("виден");
  });
}, { threshold: 0.08 });
document.querySelectorAll(".раздел, .задание").forEach((элемент) => наблюдатель.observe(элемент));

// Открытие и закрытие книг
let открытаяСтраница = null;

function открытьКнигу(номер) {
  if (открытаяСтраница) закрытьКнигу();
  const страница = document.getElementById("страница-" + номер);
  страница.hidden = false;
  страница.classList.add("открыта");
  document.body.style.overflow = "hidden";
  страница.scrollTop = 0;
  открытаяСтраница = страница;
}

function закрытьКнигу() {
  if (!открытаяСтраница) return;
  открытаяСтраница.hidden = true;
  открытаяСтраница.classList.remove("открыта");
  document.body.style.overflow = "";
  открытаяСтраница = null;
}

document.querySelectorAll(".книга").forEach((книга) => {
  книга.addEventListener("click", () => открытьКнигу(книга.dataset.страница));
  книга.addEventListener("keydown", (событие) => {
    if (событие.key === "Enter" || событие.key === " ") {
      событие.preventDefault();
      открытьКнигу(книга.dataset.страница);
    }
  });
});

document.querySelectorAll(".закрыть").forEach((кнопка) => {
  кнопка.addEventListener("click", закрытьКнигу);
});

document.querySelectorAll(".вернуться").forEach((кнопка) => {
  кнопка.addEventListener("click", закрытьКнигу);
});

document.querySelectorAll(".следующая").forEach((кнопка) => {
  кнопка.addEventListener("click", () => {
    открытьКнигу(кнопка.dataset.страница);
  });
});

document.addEventListener("keydown", (событие) => {
  if (событие.key === "Escape") закрытьКнигу();
});

// Демонстрация: столбики мелодии и ракохода
const высотыВерх = [30, 55, 80, 55];
const высотыНиз = [55, 80, 55, 30];
let демоИдёт = false;

document.getElementById("запустить-демо").addEventListener("click", () => {
  if (демоИдёт) return;
  демоИдёт = true;
  const столбикиВерх = document.getElementById("столбики-1").querySelectorAll("span");
  const столбикиНиз = document.getElementById("столбики-2").querySelectorAll("span");
  столбикиВерх.forEach((с) => с.style.height = "6px");
  столбикиНиз.forEach((с) => с.style.height = "6px");

  let шаг = 0;
  const таймер = setInterval(() => {
    столбикиВерх[шаг].style.height = высотыВерх[шаг] + "%";
    столбикиНиз[шаг].style.height = высотыНиз[шаг] + "%";
    шаг++;
    if (шаг >= 4) {
      clearInterval(таймер);
      setTimeout(() => { демоИдёт = false; }, 600);
    }
  }, 500);
});

// Демонстрация: перевернуть цепочку чисел
const цепочка1 = document.getElementById("цепочка-1");
document.getElementById("перевернуть-цепочку").addEventListener("click", () => {
  цепочка1.classList.toggle("перевёрнута");
  const числа = цепочка1.querySelectorAll("span");
  числа.forEach((число, номер) => {
    setTimeout(() => число.classList.toggle("играет"), номер * 180);
  });
});

// Демонстрация: отражение в озере
const цепочка2 = document.getElementById("цепочка-2");
let отражено = false;
document.getElementById("отразить-цепочку").addEventListener("click", () => {
  const числа = цепочка2.querySelectorAll("span");
  числа.forEach((число) => число.classList.add("играет"));
  setTimeout(() => {
    const отражённые = [3, 4, 5, 4];
    const исходные = [5, 4, 3, 4];
    числа.forEach((число, номер) => {
      число.textContent = отражено ? исходные[номер] : отражённые[номер];
    });
    отражено = !отражено;
    числа.forEach((число) => число.classList.remove("играет"));
  }, 500);
});

// Задания
let решено = 0;
const счётчик = document.getElementById("счётчик-заданий");

document.querySelectorAll(".задание").forEach((задание) => {
  const верныйИндекс = parseInt(задание.dataset.correct, 10);
  const кнопки = задание.querySelectorAll("button");
  const подсказка = задание.querySelector(".подсказка");
  let готово = false;

  кнопки.forEach((кнопка, номер) => {
    кнопка.addEventListener("click", () => {
      if (готово) return;
      if (номер === верныйИндекс) {
        кнопка.classList.add("верно");
        готово = true;
        решено++;
        счётчик.textContent = "Решено заданий: " + решено + " из 7";
      } else {
        кнопка.classList.add("неверно");
        подсказка.classList.add("показана");
        setTimeout(() => кнопка.classList.remove("неверно"), 500);
      }
    });
  });
});

// Тест
const вопросы = [
  {
    текст: "Что такое симметрия?",
    варианты: ["Когда две части похожи, как предмет и его отражение",
               "Когда предмет очень большой",
               "Когда у предмета много углов"],
    верный: 0,
    объяснение: "Симметрия — это зеркальное сходство двух половин, как у бабочки."
  },
  {
    текст: "Какое слово читается одинаково с начала и с конца?",
    варианты: ["стол", "шалаш", "окно"],
    верный: 1,
    объяснение: "«Шалаш» задом наперёд — снова «шалаш». Это перевёртыш."
  },
  {
    текст: "Что такое ракоход?",
    варианты: ["Мелодия с конца к началу",
               "Очень быстрая мелодия",
               "Самая высокая нота"],
    верный: 0,
    объяснение: "Ракоход — это мелодия, сыгранная наоборот, как краб пятится."
  },
  {
    текст: "Мелодия «1-3-5». Что будет её ракоходом?",
    варианты: ["1-3-5", "3-5-1", "5-3-1"],
    верный: 2,
    объяснение: "Переворачиваем цепочку: было «1-3-5», стало «5-3-1»."
  },
  {
    текст: "Что делает отражение с мелодией?",
    варианты: ["Увеличивает громкость",
               "Каждый шаг вверх меняет на шаг вниз",
               "Ускоряет темп"],
    верный: 1,
    объяснение: "В зеркале каждый шаг вверх превращается в такой же шаг вниз."
  },
  {
    текст: "Что делает канон?",
    варианты: ["Второй голос повторяет мелодию с опозданием, как эхо",
               "Играет все ноты одновременно",
               "Останавливает музыку"],
    верный: 0,
    объяснение: "Канон — это эхо: второй голос догоняет первый, повторяя мелодию чуть позже."
  },
  {
    текст: "Кто написал знаменитый крабовый канон?",
    варианты: ["Иоганн Себастьян Бах", "Вольфганг Моцарт", "Людвиг ван Бетховен"],
    верный: 0,
    объяснение: "Крабовый канон Бах написал в «Музыкальном приношении» 1747 года для короля Фридриха."
  }
];

const контейнер = document.getElementById("вопросы-теста");
let отвечено = 0, правильных = 0;

function собратьТест() {
  контейнер.innerHTML = "";
  отвечено = 0;
  правильных = 0;
  document.getElementById("итог-теста").hidden = true;

  вопросы.forEach((вопрос, номерВ) => {
    const блок = document.createElement("div");
    блок.className = "вопрос-теста";
    const заголовок = document.createElement("h4");
    заголовок.textContent = (номерВ + 1) + ". " + вопрос.текст;
    блок.appendChild(заголовок);

    const объяснение = document.createElement("p");
    объяснение.className = "объяснение";
    объяснение.textContent = вопрос.объяснение;

    let готово = false;
    вопрос.варианты.forEach((вариант, номерО) => {
      const кнопка = document.createElement("button");
      кнопка.textContent = вариант;
      кнопка.addEventListener("click", () => {
        if (готово) return;
        готово = true;
        if (номерО === вопрос.верный) правильных++;
        кнопка.classList.add("верно");
        блок.querySelectorAll("button").forEach((к) => {
          if (к !== кнопка) { к.disabled = true; }
        });
        объяснение.classList.add("показано");
        отвечено++;
        if (отвечено === вопросы.length) показатьИтог();
      });
      блок.appendChild(кнопка);
    });

    блок.appendChild(объяснение);
    контейнер.appendChild(блок);
  });
}

function показатьИтог() {
  const итог = document.getElementById("итог-теста");
  const текст = document.getElementById("текст-итога");
  const число = document.getElementById("кольцо-число");
  const заливка = document.getElementById("кольцо-заливка");

  let оценка = "Попробуй пройти урок ещё раз — и всё получится!";
  if (правильных === 7) оценка = "Великолепно! Ты настоящий знаток симметрии.";
  else if (правильных >= 5) оценка = "Очень хорошо! Почти всё понял.";
  else if (правильных >= 4) оценка = "Неплохо! Загляни ещё раз в книги про ракоход и зеркало.";
  текст.textContent = "Твой результат: " + правильных + " из 7. " + оценка;

  итог.hidden = false;
  число.textContent = правильных + "/7";
  setTimeout(() => {
    заливка.style.strokeDashoffset = 327 * (1 - правильных / 7);
  }, 100);
}

document.getElementById("перезапуск").addEventListener("click", собратьТест);
собратьТест();
