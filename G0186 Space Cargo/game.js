const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const stars = Array.from({ length: 80 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 1.5 + 0.5,
    alpha: Math.random() * 0.6 + 0.4
}));

function drawGameScreen() {
    // Space background
    ctx.fillStyle = "#05070e";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Starfield
    for (const star of stars) {
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
    }

    // Game screen title & prompt
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 36px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("G0186 SPACE CARGO", canvas.width / 2, canvas.height / 2 - 20);

    ctx.fillStyle = "#8aa4ff";
    ctx.font = "18px system-ui, sans-serif";
    ctx.fillText("Press Space or Click to Start", canvas.width / 2, canvas.height / 2 + 24);
}

drawGameScreen();
