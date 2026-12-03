const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const floor = {
  y: 320,
  h: 80
};

function drawStage() {
  ctx.fillStyle = "#2d3748";
  ctx.fillRect(0, floor.y, canvas.width, floor.h);
}