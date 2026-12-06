const scene = document.getElementById("animationScene");

const circleCount = 10;
const clawCount = 30;

for (let i = 1; i <= circleCount; i++) {
  const group = document.createElement("div");
  group.className = "circles";

  group.style.transform =
    `rotate(${i * 360 / circleCount}deg) translate(150px)`;

  const circle = document.createElement("div");
  circle.className = "circle";

  for (let j = 1; j <= clawCount; j++) {
    const claw = document.createElement("div");
    claw.className = "claw";

    claw.style.borderColor =
      `hsla(${j * 50 / clawCount}, 100%, 50%, 1)`;

    claw.style.transform =
      `scale(${j / clawCount}) rotate(${j * 360 / clawCount}deg) translate(-300px)`;

    circle.appendChild(claw);
  }

  group.appendChild(circle);
  scene.appendChild(group);
}