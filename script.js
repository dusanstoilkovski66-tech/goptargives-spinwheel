const wheel = document.getElementById("wheel");
const ctx = wheel.getContext("2d");

// Wheel segments
const segments = ["100 Coins", "50 Coins", "Try Again", "200 Coins", "Nothing", "Free Spin"];
const colors = ["#e74c3c", "#f1c40f", "#2ecc71", "#3498db", "#9b59b6", "#1abc9c"];
const segmentCount = segments.length;

// Draw wheel
function drawWheel() {
  const arc = (2 * Math.PI) / segmentCount;
  for (let i = 0; i < segmentCount; i++) {
    ctx.beginPath();
    ctx.fillStyle = colors[i];
    ctx.moveTo(150, 150);
    ctx.arc(150, 150, 150, i * arc, (i + 1) * arc);
    ctx.fill();
    ctx.save();
    ctx.translate(150, 150);
    ctx.rotate(i * arc + arc / 2);
    ctx.fillStyle = "white";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText(segments[i], 50, 5);
    ctx.restore();
  }
}
drawWheel();

let spinning = false;
let rotation = 0;

function spinWheel() {
  if (spinning) return;
  spinning = true;

  const spinTime = Math.random() * 3000 + 4000;
  const spinDegrees = Math.random() * 360 + 720; // at least 2 full spins
  const start = Date.now();

  const animate = () => {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / spinTime, 1);
    const easeOut = 1 - Math.pow(1 - progress, 3);
    rotation = easeOut * spinDegrees;

    ctx.save();
    ctx.clearRect(0, 0, wheel.width, wheel.height);
    ctx.translate(150, 150);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.translate(-150, -150);
    drawWheel();
    ctx.restore();

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      spinning = false;
      const selected = Math.floor(((360 - (rotation % 360)) / (360 / segmentCount))) % segmentCount;
      alert("🎉 You got: " + segments[selected] + "!");
    }
  };

  animate();
}