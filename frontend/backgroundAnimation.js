const canvas = document.getElementById('backgroundCanvas');
const ctx = canvas.getContext('2d');

let width, height;
function resize() {
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;
}
resize();
window.addEventListener('resize', resize);

// Math symbols to show falling
const symbols = ['+', '−', '×', '÷', '=', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

const drops = [];
const maxDrops = 50;

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

for (let i = 0; i < maxDrops; i++) {
  drops.push({
    x: Math.random() * width,
    y: Math.random() * height,
    speed: 1 + Math.random() * 2,
    symbol: symbols[Math.floor(Math.random() * symbols.length)],
    fontSize: 16 + Math.random() * 24,
    opacity: 0.3 + Math.random() * 0.4
  });
}

function draw() {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = 'rgba(0, 82, 204, 0.6)'; // blue with transparency
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';

  drops.forEach(drop => {
    ctx.font = `${drop.fontSize}px Arial`;
    ctx.globalAlpha = drop.opacity;
    ctx.fillText(drop.symbol, drop.x, drop.y);
    drop.y += drop.speed;
    if (drop.y > height + 20) {
      drop.y = -20;
      drop.x = Math.random() * width;
      drop.symbol = symbols[Math.floor(Math.random() * symbols.length)];
      drop.fontSize = 16 + Math.random() * 24;
      drop.speed = 1 + Math.random() * 2;
      drop.opacity = 0.3 + Math.random() * 0.4;
    }
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(draw);
}

draw();
