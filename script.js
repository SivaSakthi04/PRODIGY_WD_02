const display = document.getElementById("display");
const laps = document.getElementById("laps");

let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;
let lapCount = 1;

function formatTime(time){

    let hours = Math.floor(time / 3600000);
    let minutes = Math.floor((time % 3600000) / 60000);
    let seconds = Math.floor((time % 60000) / 1000);
    let milliseconds = Math.floor((time % 1000) / 10);

    return (
        String(hours).padStart(2,"0") + ":" +
        String(minutes).padStart(2,"0") + ":" +
        String(seconds).padStart(2,"0") + "." +
        String(milliseconds).padStart(2,"0")
    );
}

function updateTime(){
    elapsedTime = Date.now() - startTime;
    display.textContent = formatTime(elapsedTime);
}

document.getElementById("start").addEventListener("click",()=>{

    if(!running){
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateTime,10);
        running = true;
    }
});

document.getElementById("pause").addEventListener("click",()=>{

    clearInterval(timerInterval);
    running = false;
});

document.getElementById("reset").addEventListener("click",()=>{

    clearInterval(timerInterval);

    running = false;
    elapsedTime = 0;
    lapCount = 1;

    display.textContent = "00:00:00.00";
    laps.innerHTML = "";
});

document.getElementById("lap").addEventListener("click",()=>{

    if(!running) return;

    const li = document.createElement("li");

    li.innerHTML = `
        <strong>Lap ${lapCount}</strong>
        <span style="float:right">${formatTime(elapsedTime)}</span>
    `;

    laps.prepend(li);

    lapCount++;
});