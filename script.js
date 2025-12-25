const display = document.getElementById("display");
const body = document.body;

/* Insert value at cursor */
function insertValue(value) {
    const start = display.selectionStart;
    const end = display.selectionEnd;

    display.value =
        display.value.slice(0, start) +
        value +
        display.value.slice(end);

    setCursor(start + value.length);
}

/* Cursor */
function setCursor(pos) {
    display.focus();
    display.setSelectionRange(pos, pos);
}

/* Clear */
function clearDisplay() {
    display.value = "";
    setCursor(0);
}

/* Backspace */
function deleteAtCursor() {
    const start = display.selectionStart;
    const end = display.selectionEnd;

    if (start !== end) {
        display.value =
            display.value.slice(0, start) +
            display.value.slice(end);
        setCursor(start);
    } else if (start > 0) {
        display.value =
            display.value.slice(0, start - 1) +
            display.value.slice(start);
        setCursor(start - 1);
    }
}

/* Forward delete */
function forwardDelete() {
    const pos = display.selectionStart;
    display.value =
        display.value.slice(0, pos) +
        display.value.slice(pos + 1);
}

/* Calculate */
function calculate() {
    try {
        display.value = eval(display.value);
        setCursor(display.value.length);
    } catch {
        display.value = "Error";
        setCursor(display.value.length);
    }
}

/* 🌗 Toggle Theme */
function toggleTheme() {
    body.classList.toggle("dark");
    body.classList.toggle("light");
}

/* Keyboard support */
display.addEventListener("keydown", (e) => {
    const key = e.key;

    if ("0123456789+-*/.".includes(key)) return;

    if (key === "Enter" || key === "=") {
        e.preventDefault();
        calculate();
    }

    if (key === "Backspace") {
        e.preventDefault();
        deleteAtCursor();
    }

    if (key === "Delete") {
        e.preventDefault();
        forwardDelete();
    }

    if (key === "Escape") {
        e.preventDefault();
        clearDisplay();
    }

    if (
        ["ArrowLeft", "ArrowRight", "Home", "End", "Tab"].includes(key) ||
        e.ctrlKey || e.metaKey
    ) {
        return;
    }

    e.preventDefault();
});
