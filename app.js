var minutes = document.getElementById("minutes");
var seconds = document.getElementById("seconds");
var millisecond = document.getElementById("millisecond");

var ms = 0;
var sec = 0;
var min = 0;

var interval = null;

function timer() {
  ms++;
  millisecond.innerText = ms;
  if (ms === 100) {
    ms = 0;
    sec++;
    seconds.innerText = sec;
    if (sec === 60) {
      sec = 0;
      min++;
      minutes.innerText = min;
    }
  }
}

function startBtn() {
  if (interval !== null) {
    return;
  }
  interval = setInterval(timer, 10);
}
function stopBtn() {
  clearInterval(interval);
  interval = null;
}
function reset() {
  clearInterval(interval);
  ms = 0;
  sec = 0;
  min = 0;
  interval = null;
  millisecond.innerText = "00";
  seconds.innerText = "00";
  minutes.innerText = "00";
}
