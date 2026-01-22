let display = document.getElementById("display");

function inputValue(value) {
    display.value += value;
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

function clearOne() {
    display.value = display.value.slice(0, -1);
}

function clearDisplay() {
    display.value = "";
}
