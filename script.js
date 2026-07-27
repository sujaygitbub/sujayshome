document.getElementById("year").textContent = new Date().getFullYear();

if (
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  const particles = [];
  let previousX = -100;
  let previousY = -100;

  canvas.className = "pointer-fire";
  document.body.append(canvas);

  const resizeCanvas = () => {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * scale;
    canvas.height = window.innerHeight * scale;
    context.setTransform(scale, 0, 0, scale, 0, 0);
  };

  const createParticle = (x, y, speedX, speedY) => {
    particles.push({
      x: x - speedX * 1.8,
      y: y - speedY * 1.8,
      velocityX: -speedX * (0.06 + Math.random() * 0.08) + (Math.random() - 0.5) * 0.45,
      velocityY: -speedY * (0.06 + Math.random() * 0.08) - 0.7 - Math.random() * 1.2,
      radius: 3 + Math.random() * 7,
      life: 1,
      decay: 0.025 + Math.random() * 0.022,
      hue: Math.random() > 0.18 ? 28 + Math.random() * 22 : 4 + Math.random() * 14,
    });
  };

  const drawFire = () => {
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    context.globalCompositeOperation = "lighter";

    for (let index = particles.length - 1; index >= 0; index -= 1) {
      const particle = particles[index];
      particle.x += particle.velocityX;
      particle.y += particle.velocityY;
      particle.velocityY -= 0.012;
      particle.velocityX *= 0.985;
      particle.radius *= 0.972;
      particle.life -= particle.decay;

      if (particle.life <= 0 || particle.radius < 0.5) {
        particles.splice(index, 1);
        continue;
      }

      const glow = context.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, particle.radius * 2.4);
      glow.addColorStop(0, `hsla(${particle.hue}, 100%, 88%, ${particle.life})`);
      glow.addColorStop(0.28, `hsla(${particle.hue}, 100%, 62%, ${particle.life * 0.88})`);
      glow.addColorStop(0.7, `hsla(${particle.hue - 15}, 100%, 45%, ${particle.life * 0.3})`);
      glow.addColorStop(1, "hsla(0, 100%, 40%, 0)");
      context.fillStyle = glow;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius * 2.4, 0, Math.PI * 2);
      context.fill();
    }

    context.globalCompositeOperation = "source-over";
    requestAnimationFrame(drawFire);
  };

  window.addEventListener("pointermove", (event) => {
    const speedX = event.clientX - previousX;
    const speedY = event.clientY - previousY;
    const count = Math.min(6, Math.max(1, Math.ceil(Math.hypot(speedX, speedY) / 8)));
    for (let index = 0; index < count; index += 1) createParticle(event.clientX, event.clientY, speedX, speedY);
    previousX = event.clientX;
    previousY = event.clientY;
  });

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  drawFire();
}

document.querySelector(".message-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim() || "Customer";
  const service = form.elements.service.value;
  const message = form.elements.message.value.trim();
  const note = encodeURIComponent(
    `Hello Sujay, my name is ${name}. I need help with ${service}.${message ? ` Details: ${message}` : ""}`
  );

  window.location.href = `https://wa.me/917363057842?text=${note}`;
});
