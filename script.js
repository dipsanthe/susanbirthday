// Fireworks
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

let particles = [];

function createFirework() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * (canvas.height / 2);

  for (let i = 0; i < 80; i++) {
    particles.push({
      x: x,
      y: y,
      dx: (Math.random() - 0.5) * 8,
      dy: (Math.random() - 0.5) * 8,
      life: 100,
      color: `hsl(${Math.random() * 360},100%,60%)`
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = particles.length - 1; i >= 0; i--) {
    let p = particles[i];

    p.x += p.dx;
    p.y += p.dy;
    p.dy += 0.05;
    p.life--;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();

    if (p.life <= 0) {
      particles.splice(i, 1);
    }
  }

  requestAnimationFrame(animate);
}

setInterval(createFirework, 800);
animate();

// Surprise
const giftBtn = document.getElementById("giftBtn");
const giftMessage = document.getElementById("giftMessage");
const music = document.getElementById("bgMusic");

giftBtn.addEventListener("click", () => {

  giftMessage.style.display = "block";

  if (music) {
    music.play().catch(() => {});
  }

  setTimeout(() => {
    document.body.innerHTML = `
      <div style="
        position:fixed;
        top:0;
        left:0;
        width:100%;
        height:100%;
        background:black;
        display:flex;
        justify-content:center;
        align-items:center;
      ">
        <img src="surprise.jpg"
             style="
               width:100%;
               height:100%;
               object-fit:contain;
             ">
      </div>
    `;
  }, 2000);

});