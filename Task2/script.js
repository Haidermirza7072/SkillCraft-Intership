let startTime;
let elapsedTime = 0;
let interval;
let running = false;

function updateDisplay(time) {
  let minutes = Math.floor(time / 60000);
  let seconds = Math.floor((time % 60000) / 1000);
  let milliseconds = Math.floor((time % 1000) / 10);

  document.getElementById("display").innerText =
    `${String(minutes).padStart(2,'0')}:` +
    `${String(seconds).padStart(2,'0')}:` +
    `${String(milliseconds).padStart(2,'0')}`;
}

function start() {
  if (!running) {
    startTime = Date.now() - elapsedTime;
    interval = setInterval(() => {
      elapsedTime = Date.now() - startTime;
      updateDisplay(elapsedTime);
    }, 10);
    running = true;
  }
}

function pause() {
  clearInterval(interval);
  running = false;
}

function reset() {
  clearInterval(interval);
  running = false;
  elapsedTime = 0;
  updateDisplay(0);
  document.getElementById("laps").innerHTML = "";
}

function lap() {
  if (running) {
    let lapTime = document.createElement("li");
    lapTime.innerText = document.getElementById("display").innerText;
    document.getElementById("laps").appendChild(lapTime);
  }
}