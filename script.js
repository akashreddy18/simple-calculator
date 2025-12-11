function append(input) {
    document.getElementById("display").value += input;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function backspace() {
    let screen = document.getElementById("display").value;
    document.getElementById("display").value = screen.slice(0, -1);
}

function calculate() {
    let result = document.getElementById("display").value;
    try {
        document.getElementById("display").value = eval(result);
    } catch {
        document.getElementById("display").value = "Error";
    }
}
