const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const STAR_LAYERS = [
    { count: 60, speed: 0.25, maxRadius: 1.0, alpha: 0.45 },
    { count: 45, speed: 0.6, maxRadius: 1.5, alpha: 0.7 },
    { count: 25, speed: 1.2, maxRadius: 2.2, alpha: 0.95 }
];

const stars = STAR_LAYERS.flatMap((layer) =>
    Array.from({ length: layer.count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * layer.maxRadius + 0.4,
        speed: layer.speed,
        alpha: layer.alpha * (0.6 + Math.random() * 0.4)
    }))
);

function drawSpaceBackground() {
    const bgGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    bgGradient.addColorStop(0, "#03050c");
    bgGradient.addColorStop(0.5, "#070b1a");
    bgGradient.addColorStop(1, "#040610");
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle nebula glow effects
    const nebula1 = ctx.createRadialGradient(180, 160, 20, 180, 160, 240);
    nebula1.addColorStop(0, "rgba(68, 92, 214, 0.14)");
    nebula1.addColorStop(1, "rgba(68, 92, 214, 0)");
    ctx.fillStyle = nebula1;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const nebula2 = ctx.createRadialGradient(620, 430, 20, 620, 430, 260);
    nebula2.addColorStop(0, "rgba(138, 68, 214, 0.12)");
    nebula2.addColorStop(1, "rgba(138, 68, 214, 0)");
    ctx.fillStyle = nebula2;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function updateAndDrawStars() {
    for (const star of stars) {
        star.y += star.speed;
        if (star.y > canvas.height) {
            star.y = -star.radius;
            star.x = Math.random() * canvas.width;
        }

        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}

const player = {
    x: canvas.width / 2,
    y: canvas.height - 80,
    width: 44,
    height: 52,
    speed: 5
};

function drawSpaceship(ship) {
    ctx.save();
    ctx.translate(ship.x, ship.y);

    // Thruster glow
    const thruster = ctx.createRadialGradient(0, ship.height / 2 + 4, 2, 0, ship.height / 2 + 6, 16);
    thruster.addColorStop(0, "rgba(110, 210, 255, 0.95)");
    thruster.addColorStop(0.5, "rgba(64, 140, 255, 0.5)");
    thruster.addColorStop(1, "rgba(64, 140, 255, 0)");
    ctx.fillStyle = thruster;
    ctx.beginPath();
    ctx.arc(0, ship.height / 2 + 6, 16, 0, Math.PI * 2);
    ctx.fill();

    // Wings
    ctx.fillStyle = "#3a5699";
    ctx.beginPath();
    ctx.moveTo(-ship.width / 2, ship.height / 2 - 4);
    ctx.lineTo(0, -ship.height / 2 + 12);
    ctx.lineTo(ship.width / 2, ship.height / 2 - 4);
    ctx.lineTo(0, ship.height / 2 - 12);
    ctx.closePath();
    ctx.fill();

    // Main hull
    ctx.fillStyle = "#dbe6ff";
    ctx.strokeStyle = "#8aa4ff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -ship.height / 2);
    ctx.lineTo(ship.width / 3, ship.height / 2 - 2);
    ctx.lineTo(0, ship.height / 2 - 10);
    ctx.lineTo(-ship.width / 3, ship.height / 2 - 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cockpit
    ctx.fillStyle = "#5ec8ff";
    ctx.beginPath();
    ctx.ellipse(0, -4, 5, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

function drawGameScreen() {
    drawSpaceBackground();
    updateAndDrawStars();
    drawSpaceship(player);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 36px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("G0186 SPACE CARGO", canvas.width / 2, canvas.height / 2 - 20);

    ctx.fillStyle = "#8aa4ff";
    ctx.font = "18px system-ui, sans-serif";
    ctx.fillText("Press Space or Click to Start", canvas.width / 2, canvas.height / 2 + 24);

    requestAnimationFrame(drawGameScreen);
}

requestAnimationFrame(drawGameScreen);
