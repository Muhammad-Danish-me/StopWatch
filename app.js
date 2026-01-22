var minutes = document.getElementById("minutes");
var seconds = document.getElementById("seconds");
var millisecond = document.getElementById("millisecond");

var count = 0;
var interval = "";

function timer() {
  count++;
  millisecond.innerText = count;
}

function startBtn() {
  interval = setInterval(timer, 100);
}
function stopBtn() {
  clearInterval(interval);
}
function reset() {
  clearInterval(interval);
  millisecond.innerText = "00";
  count = 0;
}
