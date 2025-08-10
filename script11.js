let redLight = document.getElementById("red");
let orangeLight = document.getElementById("orange");
let greenLight = document.getElementById("green");

let redBtn = document.getElementById("btn1");
let orangeBtn = document.getElementById("btn2");
let greenBtn = document.getElementById("btn3");

function showRed() {
    redLight.style.backgroundColor = "red";
    orangeLight.style.backgroundColor = "grey";
    greenLight.style.backgroundColor = "grey";
}

function showOrange() {
    redLight.style.backgroundColor = "grey";
    orangeLight.style.backgroundColor = "orange";
    greenLight.style.backgroundColor = "grey";
}

function showGreen() {
    redLight.style.backgroundColor = "grey";
    orangeLight.style.backgroundColor = "grey";
    greenLight.style.backgroundColor = "green";
}

// Button click handlers
redBtn.onclick = showRed;
orangeBtn.onclick = showOrange;
greenBtn.onclick = showGreen;

// Automatic cycle every 10 seconds
let lights = [showRed, showOrange, showGreen];
let index = 0;

function cycleLights() {
    lights[index]();
    index = (index + 1) % lights.length;
}

cycleLights(); // Start with red
setInterval(cycleLights, 10000); // Change every 10 seconds
