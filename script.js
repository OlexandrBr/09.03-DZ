function setOut(id, text) {
  document.getElementById(id).textContent = text;
}


// 1. Сума чисел у діапазоні
function task1() {
  const a = Number(document.getElementById("t1a").value);
  const b = Number(document.getElementById("t1b").value);

  if (isNaN(a) || isNaN(b)) {
    setOut("out1", "Введи обидва числа.");
    return;
  }

  let start = Math.min(a, b);
  let end = Math.max(a, b);
  let sum = 0;

  for (let i = start; i <= end; i++) {
    sum += i;
  }

  setOut("out1", `Сума чисел від ${start} до ${end} = ${sum}`);
}


// 2. НСД
function task2() {
  let a = Math.abs(Number(document.getElementById("t2a").value));
  let b = Math.abs(Number(document.getElementById("t2b").value));

  if (isNaN(a) || isNaN(b)) {
    setOut("out2", "Введи обидва числа.");
    return;
  }

  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }

  setOut("out2", `НСД = ${a}`);
}


// 3. Усі дільники
function task3() {
  const n = Number(document.getElementById("t3").value);

  if (isNaN(n) || n <= 0) {
    setOut("out3", "Введи додатне число.");
    return;
  }

  let result = "";

  for (let i = 1; i <= n; i++) {
    if (n % i === 0) {
      result += i + " ";
    }
  }

  setOut("out3", `Дільники числа ${n}: ${result}`);
}


// 4. Кількість цифр
function task4() {
  let n = document.getElementById("t4").value.trim();

  if (n === "") {
    setOut("out4", "Введи число.");
    return;
  }

  if (n[0] === "-") {
    n = n.slice(1);
  }

  setOut("out4", `Кількість цифр: ${n.length}`);
}


// 5. Статистика 10 чисел
function task5() {
  const raw = document.getElementById("t5").value.trim();

  if (raw === "") {
    setOut("out5", "Введіть 10 чисел.");
    return;
  }

  const arr = raw.split(/\s+/).map(Number);

  if (arr.length !== 10 || arr.some(num => isNaN(num))) {
    setOut("out5", "Потрібно ввести рівно 10 чисел через пробіл.");
    return;
  }

  let pos = 0;
  let neg = 0;
  let zero = 0;
  let even = 0;
  let odd = 0;

  for (let i = 0; i < arr.length; i++) {
    let num = arr[i];

    if (num > 0) pos++;
    else if (num < 0) neg++;
    else zero++;

    if (num % 2 === 0) even++;
    else odd++;
  }

  setOut(
    "out5",
    `Додатні: ${pos}
Від'ємні: ${neg}
Нулі: ${zero}
Парні: ${even}
Непарні: ${odd}`
  );
}


// 6. Калькулятор
function task6() {
  const a = Number(document.getElementById("t6a").value);
  const b = Number(document.getElementById("t6b").value);
  const op = document.getElementById("t6op").value;

  if (isNaN(a) || isNaN(b)) {
    setOut("out6", "Введи обидва числа.");
    return;
  }

  let result;

  if (op === "+") result = a + b;
  else if (op === "-") result = a - b;
  else if (op === "*") result = a * b;
  else if (op === "/") {
    if (b === 0) {
      setOut("out6", "На нуль ділити не можна.");
      return;
    }
    result = a / b;
  }

  setOut("out6", `Результат: ${result}`);
}


// 7. Зсув цифр
function task7() {
  const num = document.getElementById("t7num").value.trim();
  let shift = Number(document.getElementById("t7shift").value);

  if (num === "" || isNaN(shift)) {
    setOut("out7", "Введи число і зсув.");
    return;
  }

  shift = shift % num.length;

  const result = num.slice(shift) + num.slice(0, shift);

  setOut("out7", `Результат: ${result}`);
}


// 8. Дні тижня
const days = ["Понеділок", "Вівторок", "Середа", "Четвер", "П'ятниця", "Субота", "Неділя"];
let dayIndex = 0;

function task8() {
  setOut("out8", days[dayIndex]);
  dayIndex = (dayIndex + 1) % 7;
}


// 9. Таблиця множення
function task9() {
  let result = "";

  for (let i = 2; i <= 9; i++) {
    for (let j = 1; j <= 10; j++) {
      result += `${i} × ${j} = ${i * j}\n`;
    }
    result += "\n";
  }

  setOut("out9", result);
}


// 10. Гра "Вгадай число"
let min10 = 0;
let max10 = 100;
let mid10 = 50;
let gameStarted10 = false;

function startTask10() {
  min10 = 0;
  max10 = 100;
  mid10 = Math.floor((min10 + max10) / 2);
  gameStarted10 = true;

  setOut("out10", `Ваше число ${mid10}? Натисни:
< якщо менше
> якщо більше
= якщо вгадав`);
}

function answerTask10(answer) {
  if (!gameStarted10) {
    setOut("out10", 'Спочатку натисни "Почати гру".');
    return;
  }

  if (answer === "=") {
    setOut("out10", `Я вгадав число: ${mid10}`);
    gameStarted10 = false;
    return;
  }

  if (answer === "<") {
    max10 = mid10 - 1;
  } else if (answer === ">") {
    min10 = mid10 + 1;
  }

  if (min10 > max10) {
    setOut("out10", "Щось не сходиться. Схоже, десь відповідь була нечесна.");
    gameStarted10 = false;
    return;
  }

  mid10 = Math.floor((min10 + max10) / 2);

  setOut("out10", `Ваше число ${mid10}? Натисни:
< якщо менше
> якщо більше
= якщо вгадав`);
}