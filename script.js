let display = document.getElementById("display");
let history = document.getElementById("history");
let isDark = false;

// Basic input
function press(val) {
    display.value += val;
}

// Clear
function clearDisplay() {
    display.value = "";
}

// Backspace
function back() {
    display.value = display.value.slice(0, -1);
}

// Calculate + Save History
function calculate() {
    if (display.value === "") return;
    
    try {
        let result = eval(display.value.replace("%", "/100"));
        history.innerHTML += `${display.value} = ${result}<br>`;
        display.value = result;
    } catch {
        display.value = "Error";
    }
}

// Scientific functions
function sci(type) {
    let num = parseFloat(display.value);
    if (isNaN(num)) return;

    let result = 0;

    switch (type) {
        case 'sin': result = Math.sin(num); break;
        case 'cos': result = Math.cos(num); break;
        case 'tan': result = Math.tan(num); break;
        case 'sqrt': result = Math.sqrt(num); break;
        case 'pow': result = Math.pow(num, 2); break;
    }

    history.innerHTML += `${type}(${num}) = ${result}<br>`;
    display.value = result;
}

// Theme toggle
document.getElementById("themeBtn").onclick = () => {
    document.body.classList.toggle("dark");
    isDark = !isDark;
};

// Scientific toggle
document.getElementById("sciBtn").onclick = () => {
    document.getElementById("scientific").classList.toggle("hide");
};
