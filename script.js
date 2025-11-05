const rocket = document.getElementById("rocket");
let speed = 3; // default speed (seconds)

function launchRocket() {
  rocket.style.transition = `transform ${speed}s linear`;
  rocket.style.transform = "translateY(-100vh)";
}

function resetRocket() {
  rocket.style.transition = "transform 1s linear";
  rocket.style.transform = "translateY(0)";
}

function setSpeed(level) {
  if (level === "slow") speed = 3;
  else if (level === "normal") speed = 1;
  else if (level === "fast") speed = 0.4;

  alert(`Rocket speed set to: ${level}`);
}
