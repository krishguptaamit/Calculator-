const display = document.getElementById("display");

let shouldReset = false;


// NUMBER + DECIMAL + OPERATOR
function appendValue(value) {

  // Operator
  if (["+", "-", "*", "/"].includes(value)) {
    addOperator(value);
    return;
  }

  // Result ke baad number
  if (shouldReset) {
    display.value = "0";
    shouldReset = false;
  }

  // Decimal
  if (value === ".") {

    const parts = display.value.split(/[+\-*/]/);
    const currentNumber = parts[parts.length - 1];

    if (currentNumber.includes(".")) {
      return;
    }
  }

  // Starting zero replace
  if (display.value === "0") {
    display.value = value;
  } else {
    display.value += value;
  }
}


// OPERATOR
function addOperator(operator) {

  if (display.value === "Error") {
    display.value = "0";
    shouldReset = false;
  }

  if (shouldReset) {
    shouldReset = false;
  }

  const lastChar = display.value.slice(-1);

  // Agar last me operator hai
  if (["+", "-", "*", "/"].includes(lastChar)) {

    display.value =
      display.value.slice(0, -1) + operator;

  } else {

    display.value += operator;
  }
}


// PERCENTAGE
function percentage() {

  if (display.value === "Error") {
    return;
  }

  const value = Number(display.value);

  if (Number.isNaN(value)) {
    display.value = "Error";
    shouldReset = true;
    return;
  }

  display.value = value / 100;

  shouldReset = true;
}


// CLEAR
function clearDisplay() {

  display.value = "0";

  shouldReset = false;
}


// DELETE
function deleteLast() {

  if (
    display.value === "Error" ||
    shouldReset
  ) {
    clearDisplay();
    return;
  }

  display.value =
    display.value.slice(0, -1);

  if (display.value === "") {
    display.value = "0";
  }
}


// CALCULATE
function calculate() {

  try {

    let expression = display.value;

    // Last me operator ho to remove
    const lastChar = expression.slice(-1);

    if (["+", "-", "*", "/"].includes(lastChar)) {
      expression = expression.slice(0, -1);
    }

    if (expression === "") {
      display.value = "0";
      return;
    }

    const result = Function(
      `"use strict"; return (${expression})`
    )();

    if (!Number.isFinite(result)) {
      throw new Error();
    }

    if (Number.isInteger(result)) {
      display.value = result;
    } else {
      display.value = Number(result.toFixed(8));
    }

    shouldReset = true;

  } catch (error) {

    display.value = "Error";

    shouldReset = true;
  }
}