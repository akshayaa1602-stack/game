const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

function init() {
    ctx.fillStyle = "#05070e";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#8aa4ff";
    ctx.font = "20px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("G0186 Space Cargo - Ready", canvas.width / 2, canvas.height / 2);
}

init();
