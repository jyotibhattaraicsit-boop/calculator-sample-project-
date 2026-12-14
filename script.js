const display = document.getElementById('display');

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    // Evaluate the expression safely
    const result = eval(display.value);
    
    // Handle division by zero and invalid results
    if (!isFinite(result)) {
      display.value = 'Error';
      return;
    }
    
    display.value = result;
  } catch (error) {
    display.value = 'Error';
  }
}