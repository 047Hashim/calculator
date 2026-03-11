const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.innerText;

    if (value === "AC") {
      display.innerText = "";
    } else if (value === "DEL") {
      display.innerText = display.innerText.slice(0, -1);
    } else if (value === "=") {
      try {
        display.innerText = evalExpression(display.innerText);
      } catch {
        display.innerText = "Error";
      }
    } else {
      display.innerText += value;
    }
  });
});

function evalExpression(expression) {
  let numbers = expression.match(/\d*\.?\d+/g) || [];
  let operators = expression.match(/[+\-*/%]/g) || [];
  if (/[a-zA-Z]/.test(expression)) {
    throw new Error("Error");
  }
  if (numbers.length === 0 && operators.length === 0 && expression === "") {
    return "";
  }
  numbers = numbers.map(Number);
  if (numbers.length !== operators.length + 1) {
    throw new Error("Error");
  }

  for (let i = 0; i < operators.length; i++) {
    if (operators[i] === "*" || operators[i] === "/" || operators[i] === "%") {
      let result;
      if (operators[i] === "*") result = numbers[i] * numbers[i + 1];
      if (operators[i] === "/") result = numbers[i] / numbers[i + 1];
      if (operators[i] === "%") result = numbers[i] % numbers[i + 1];

      numbers.splice(i, 2, result);
      operators.splice(i, 1);
      i--;
    }
  }

  let finalResult = numbers[0];
  for (let i = 0; i < operators.length; i++) {
    if (operators[i] === "+") finalResult += numbers[i + 1];
    else if (operators[i] === "-") finalResult -= numbers[i + 1];
  }

  return finalResult;
}
