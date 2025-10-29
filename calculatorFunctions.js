// what are the differences between let and var?
let currentNumber = "0";

// add, subtract, multiply, or divide
let operation = "";

// Bookkeeping variables
let storedNumber = "0";
let justPressedOperation = false;
let zeroError = false;

function placeDigit(digit) {
  // Places a digit into the current number if not doing an operation.
  if (currentNumber === "0" || justPressedOperation || zeroError) {
    currentNumber = digit.toString();
  } else {
    currentNumber += digit.toString();
  }

  justPressedOperation = false;
  zeroError = false;
  updateDisplay();
}

// Adds a decimal to the number if not doing an operation.
function addDecimal() {
  // If the decimal is already in the number.
  if (currentNumber.includes(".")) {
    return;
  }

  // Adds the decimal to the current number.
  currentNumber += ".";
  updateDisplay();
}

// Sets an operation into the equation.
function setOperation(operationPressed) {
  operation = operationPressed;
  storedNumber = currentNumber;
  updateDisplay();
  justPressedOperation = true;
}

// Sets a positive or negative sign into the current number using the +/- button.
function switchSign() {
  currentNumber = parseFloat(currentNumber) * -1;
  currentNumber = currentNumber.toString();
  updateDisplay();
}

// The percentage button.
function percentage() {
  currentNumber = parseFloat(currentNumber) / 100;
  currentNumber = currentNumber.toString();
  updateDisplay();
  justPressedOperation = true;
}

function reset() {
  // Resets the current number.
  currentNumber = "0";
  storedNumber = "0";
  operation = "";
  zeroError = false;
  justPressedOperation = false;
  updateDisplay();
}

function backspace() {
  // Removes a digit from the current number.
  currentNumber = currentNumber.slice(0, currentNumber.length - 1);
  if (currentNumber.length == 0) {
    currentNumber = "0";
  }
  updateDisplay();
}

function decimalMath(x, y) {
  /*
  > var x = 0.1
  > var y = 0.2
  > var cf = 10
  > x * y
  0.020000000000000004
  > ((x * cf) * (y * cf)) / cf
  0.02
  */
  // Figure out cf of 5.01
  // decimalDigits : number  = 2
  // cf = 10^decimalDigits
  var result = "";

  var cf = 0;

  // Decimal digits describe how many digits are present after the decimal.
  var decimalDigitsX = x.length - 1 - x.indexOf(".");
  var decimalDigitsY = y.length - 1 - y.indexOf(".");

  // Take a ten, take it to the power of the larger digit value.
  if (decimalDigitsX > decimalDigitsY) {
    cf = 10 ** decimalDigitsX;
  } else {
    cf = 10 ** decimalDigitsY;
  }

  // Perform accurate decimal math using the correction factor. For some reason, computers cannot do decimals accurately.
  var bigX = parseFloat(x) * cf;
  var bigY = parseFloat(y) * cf;
  bigX = Math.round(bigX);
  bigY = Math.round(bigY);
  switch (operation) {
    case "+":
      result = (bigX + bigY) / cf;
      break;
    case "-":
      result = (bigX - bigY) / cf;
      break;
    case "*":
      result = (bigX * bigY) / (cf * cf);
      break;
    //ignore
    case "/":
      if (y === "0") {
        result = "You cannot divide by zero.";
        zeroError = true;
        operation = "";
      } else {
        result = bigX / bigY;
      }
      break;
    default:
    //nothing
  }

  return result;
}

// Gets the final result of an equation.
function getTotal() {
  if (storedNumber.includes(".") || currentNumber.includes(".")) {
    currentNumber = decimalMath(storedNumber, currentNumber);
    updateDisplay();
    return;
  }

  switch (operation) {
    case "+":
      // addition
      currentNumber = parseInt(storedNumber) + parseInt(currentNumber);
      currentNumber = currentNumber.toString();
      break;
    case "-":
      // subtraction
      currentNumber = parseInt(storedNumber) - parseInt(currentNumber);
      currentNumber = currentNumber.toString();
      break;
    case "*":
      // multiplication
      currentNumber = parseInt(storedNumber) * parseInt(currentNumber);
      currentNumber = currentNumber.toString();
      break;
    case "/":
      // division
      if (currentNumber === "0") {
        currentNumber = "You cannot divide by zero.";
        zeroError = true;
        operation = "";
      } else {
        currentNumber = parseInt(storedNumber) / parseInt(currentNumber);
        currentNumber = currentNumber.toString();
      }
      break;
    default:
    // nothing
  }
  updateDisplay();
}

// Updates the display shown on screen.
function updateDisplay() {
  document.getElementById("total").textContent = currentNumber;
}

function calculatorKeys() {
  // Gives key inputs into the calculator.
  // lambdas
  document.addEventListener("keydown", (e) => {
    document.activeElement.blur();
    const isNumber = isFinite(e.key);
    if (isNumber) {
      // Digits
      placeDigit(e.key);
    } else if (e.key == ".") {
      // Decimals
      addDecimal();
    } else if (e.key == "+" || e.key == "-" || e.key == "*" || e.key == "/") {
      // Operations
      setOperation(e.key);
    } else if (e.key == "=" || e.key == "Enter") {
      // Results
      // The "Enter" key is based on Windows key inputs. "Return" is the Mac equivalent.
      getTotal();
    } else if (e.key == "Backspace") {
      // Backspace
      backspace();
    } else if (e.key == "c") {
      // Reset
      reset();
    }
    updateDisplay();
  });
}
calculatorKeys();
