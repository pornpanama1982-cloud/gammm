const bgm = document.getElementById("bgm");
let step = 0;

function startSurprise() {
  bgm.play();
  document.getElementById("hint").style.display = "none";
  document.getElementById("step1").style.display = "block";
}

function nextStep() {
  document.getElementById("step1").style.display = "none";
  document.getElementById("step2").style.display = "block";
}
