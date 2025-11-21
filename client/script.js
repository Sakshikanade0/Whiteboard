const socket = io("http://localhost:5000");

const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth - 40;
canvas.height = window.innerHeight - 150;

let drawing = false;

canvas.addEventListener("mousedown", () => (drawing = true));
canvas.addEventListener("mouseup", () => (drawing = false));
canvas.addEventListener("mousemove", draw);

function draw(e) {
  if (!drawing) return;

  const x = e.clientX;
  const y = e.clientY;

  drawLine(x, y);
  socket.emit("draw", { x, y });
}

socket.on("draw", (data) => {
  drawLine(data.x, data.y);
});

function drawLine(x, y) {
  ctx.fillStyle = "black";
  ctx.fillRect(x, y, 4, 4);
}
