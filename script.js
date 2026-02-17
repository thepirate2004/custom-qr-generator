const generateBtn = document.getElementById("generateBtn");
const reloadBtn = document.getElementById("reloadBtn");
const form = document.getElementById("boardingForm");
const qrResult = document.getElementById("qrResult");
const dateInput = document.getElementById("date");
const timeInput = document.getElementById("time");
const nameInput = document.getElementById("name");
const flightInput = document.getElementById("flight");
const seatInput = document.getElementById("seat");

const pad2 = (num) => String(num).padStart(2, "0");
const formatDateLocal = (d) =>
    `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const formatTimeLocal = (d) => `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
const upperAlpha = (value) => String(value || "").toUpperCase();
const forceUppercase = (input) => {
    input.addEventListener("input", () => {
        input.value = upperAlpha(input.value);
    });
};

const setDateMinToday = () => {
    const now = new Date();
    dateInput.min = formatDateLocal(now);
};

const setTimeMinForDate = () => {
    const now = new Date();
    const todayStr = formatDateLocal(now);

    if (dateInput.value === todayStr) {
        timeInput.min = formatTimeLocal(now);
    } else {
        timeInput.removeAttribute("min");
    }
};

setDateMinToday();
setTimeMinForDate();
forceUppercase(nameInput);
forceUppercase(flightInput);
forceUppercase(seatInput);

dateInput.addEventListener("change", () => {
    setTimeMinForDate();
});

timeInput.addEventListener("change", () => {
    setTimeMinForDate();
});

generateBtn.addEventListener("click", () => {

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const boardingData = {
        app: "BOARDING_QR_V1",
        name: upperAlpha(document.getElementById("name").value),
        flight: upperAlpha(document.getElementById("flight").value),
        seat: upperAlpha(document.getElementById("seat").value),
        date: document.getElementById("date").value,
        time: document.getElementById("time").value,
        terminal: document.getElementById("terminal").value,
        gate: document.getElementById("gate").value
    };

    const qrData = JSON.stringify(boardingData);

    qrResult.innerHTML = "";

    new QRCode(qrResult, {
        text: qrData,
        width: 200,
        height: 200
    });
});

reloadBtn.addEventListener("click", () => {
    form.reset();
    qrResult.innerHTML = "";
});
