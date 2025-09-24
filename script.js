const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const equals = document.getElementById("equals");
const clear = document.getElementById("clear");

let currentInput = "";

// Handle button clicks
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("data-value");

    if (value) {
      currentInput += value;
      display.value = currentInput;
    }
  });
});

// Handle equals (=)
equals.addEventListener("click", () => {
  try {
    display.value = eval(currentInput); // basic parsing
    currentInput = display.value;
  } catch (error) {
    display.value = "Error";
    currentInput = "";
  }
});

// Handle clear (C)
clear.addEventListener("click", () => {
  currentInput = "";
  display.value = "";
});

// Handle keyboard input
document.addEventListener("keydown", (event) => {
  if (!isNaN(event.key) || ["+", "-", "*", "/", "."].includes(event.key)) {
    currentInput += event.key;
    display.value = currentInput;
  } else if (event.key === "Enter") {
    try {
      display.value = eval(currentInput);
      currentInput = display.value;
    } catch {
      display.value = "Error";
      currentInput = "";
    }
  } else if (event.key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
  } else if (event.key === "Escape") {
    currentInput = "";
    display.value = "";
  }
});
