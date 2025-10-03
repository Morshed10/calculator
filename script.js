// Display select
const display = document.getElementById('result');
// All buttons
const buttons = document.querySelectorAll('.buttons-grid .btn');
const modeToggle = document.getElementById("modeToggle");

let currentExpression = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const buttonText = button.textContent;

        if (button.classList.contains('clear-btn')) {
            // Clear all
            currentExpression = '';
            display.value = '';
        } 
        else if (button.classList.contains('equal-btn')) {
            // Calculate result
            try {
                let expressionToEvaluate = currentExpression.replace(/%/g, '/100');
                const result = eval(expressionToEvaluate);
                display.value = result;
                currentExpression = result.toString();
            } catch (e) {
                display.value = 'Error';
                currentExpression = '';
            }
        } 
        else if (buttonText === '+/-') {
            // Toggle sign of last number
            if (currentExpression !== '') {
                let lastNumMatch = currentExpression.match(/(-?\d+\.?\d*)$/);
                if (lastNumMatch) {
                    let lastNum = lastNumMatch[0];
                    let toggledNum = (parseFloat(lastNum) * -1).toString();
                    currentExpression = currentExpression.slice(0, -lastNum.length) + toggledNum;
                    display.value = currentExpression;
                }
            }
        } 
        else {
            // Numbers and operators
            currentExpression += buttonText;
            display.value = currentExpression;
        }
    });
});

// Dark/Light Mode Toggle
modeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    if (document.body.classList.contains('dark')) {
        modeToggle.textContent = "Light Mode";
    } else {
        modeToggle.textContent = "Dark Mode";
    }
});



document.addEventListener("DOMContentLoaded", () => {
  const display = document.getElementById("display");
  const buttons = document.querySelectorAll(".btn");

  let currentInput = "";
  let operator = "";
  let firstOperand = "";

  function updateDisplay(value) {
    display.value = value;
  }

  function clear() {
    currentInput = "";
    operator = "";
    firstOperand = "";
    updateDisplay("");
  }

  function calculate() {
    let result;
    const secondOperand = currentInput;
    if (!firstOperand || !operator || !secondOperand) return;

    const num1 = parseFloat(firstOperand);
    const num2 = parseFloat(secondOperand);

    switch (operator) {
      case "+": result = num1 + num2; break;
      case "-": result = num1 - num2; break;
      case "*": result = num1 * num2; break;
      case "/": result = num2 !== 0 ? num1 / num2 : "Error"; break;
    }
    updateDisplay(result);
    currentInput = result.toString();
    operator = "";
    firstOperand = "";
  }

  // Handle button clicks
  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const value = button.getAttribute("data-value");

      if (value === "AC") {
        clear();
      } else if (["+", "-", "*", "/"].includes(value)) {
        if (currentInput) {
          firstOperand = currentInput;
          operator = value;
          currentInput = "";
        }
      } else if (value === "=") {
        calculate();
      } else {
        currentInput += value;
        updateDisplay(currentInput);
      }
    });
  });

  // Handle keyboard input
  document.addEventListener("keydown", (event) => {
    const key = event.key;

    if (!isNaN(key) || key === ".") {
      currentInput += key;
      updateDisplay(currentInput);
    }
    else if (["+", "-", "*", "/"].includes(key)) {
      if (currentInput) {
        firstOperand = currentInput;
        operator = key;
        currentInput = "";
      }
    }
    else if (key === "Enter") {
      event.preventDefault();
      calculate();
    }
    else if (key === "Backspace") {
      currentInput = currentInput.slice(0, -1);
      updateDisplay(currentInput);
    }
    else if (key === "Escape") {
      clear();
    }
  });
});





