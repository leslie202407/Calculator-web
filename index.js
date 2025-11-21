let display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

function scientific(type) {
    let value = parseFloat(display.value);

    if (type === "sin") display.value = Math.sin(value);
    if (type === "cos") display.value = Math.cos(value);
    if (type === "tan") display.value = Math.tan(value);
    if (type === "sqrt") display.value = Math.sqrt(value);
    if (type === "log") display.value = Math.log10(value);
    if (type === "exp") display.value = Math.exp(value);
    if (type === "pow")  display.value = Math.pow(value, 2);
    if (type === "pi") display.value += Math.PI;
}
