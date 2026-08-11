const display = document.getElementById("display");

let shouldReset = false;

// Number, decimal aur operator handle karega
function appendValue(value) {

  // Agar operator click hua
  if (["+", "-", "×", "÷", "*", "/"].includes(value)) {
    addOperator(value);
    return;
  }

  // Result ke baad number click = new calculation
  if (shouldReset) {
    display.value = "0";
    shouldReset = false;
  }

  // Decimal
  if (value === ".") {
    const currentNumber = display.value.split(/[+\-×÷*/]/).pop();

    if (currentNumber.includes(".")) {
      return;
    }
  }

  // Starting 0 replace
  if (display.value === "0") {
    display.value = value;
  } else {
    display.value += value;
  }
}


// Operator handle
function addOperator(operator) {

  // Error ke baad reset
  if (display.value === "Error") {
    display.value = "0";
  }

  // Result ke baad operator lagao
  // Example: 45 + 10 = 55, phir + => 55+
  if (shouldReset) {
    shouldReset = false;
  }

  const lastChar = display.value.slice(-1);

  // Agar last character already operator hai
  if (["+", "-", "×", "÷", "*", "/"].includes(lastChar)) {
    display.value = display.value.slice(0, -1) + operator;
  } else {
    display.value += operator;
  }
}


// Percentage
function percentage() {
  if (display.value === "Error") return;

  try {
    display.value = Number(display.value) / 100;
    shouldReset = true;
  } catch {
    display.value = "Error";
    shouldReset = true;
  }
}


// All Clear
function clearDisplay() {
  display.value = "0";
  shouldReset = false;
}


// Delete
function deleteLast() {

  if (display.value === "Error" || shouldReset) {
    clearDisplay();
    return;
  }

  display.value = display.value.slice(0, -1);

  if (display.value === "") {
    display.value = "0";
  }
}


// Calculate
function calculate() {

  try {

    let expression = display.value
      .replace(/×/g, "*")
      .replace(/÷/g, "/");

    // Last me operator ho to remove
    const lastChar = expression.slice(-1);

    if (["+", "-", "*", "/"].includes(lastChar)) {
      expression = expression.slice(0, -1);
    }

    if (expression === "") {
      display.value = "0";
      return;
    }

    const result = eval(expression);

    if (!Number.isFinite(result)) {
      throw new Error();
    }

    display.value = result;
    shouldReset = true;

  } catch {
    display.value = "Error";
    shouldReset = true;
  }
}