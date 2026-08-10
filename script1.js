let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;


// HTML elements
let display = document.getElementById("display");

let start = document.getElementById("start");
let stop = document.getElementById("stop");
let reset = document.getElementById("reset");
let lap = document.getElementById("lap");

let list = document.getElementById("list");


// Format numbers
function format(number) {

    if (number < 10) {
        return "0" + number;
    }

    return number;
}


// Update display
function updateDisplay() {

    display.innerText =
        format(hours) + ":" +
        format(minutes) + ":" +
        format(seconds) + ":" +
        format(milliseconds);
}


// START
start.addEventListener("click", function () {

    if (timer === null) {

        timer = setInterval(function () {

            milliseconds++;

            if (milliseconds === 100) {
                milliseconds = 0;
                seconds++;
            }

            if (seconds === 60) {
                seconds = 0;
                minutes++;
            }

            if (minutes === 60) {
                minutes = 0;
                hours++;
            }

            updateDisplay();

        }, 10);
    }
});


// STOP
stop.addEventListener("click", function () {

    clearInterval(timer);

    timer = null;
});


// RESET
reset.addEventListener("click", function () {

    clearInterval(timer);

    timer = null;

    milliseconds = 0;
    seconds = 0;
    minutes = 0;
    hours = 0;

    updateDisplay();

    list.innerHTML = "";
});


// LAP
lap.addEventListener("click", function () {

    let li = document.createElement("li");

    li.innerText =
        format(hours) + ":" +
        format(minutes) + ":" +
        format(seconds) + ":" +
        format(milliseconds);

    list.appendChild(li);
});