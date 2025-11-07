const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

    //  cîrculo.
let circle = {
    x: 200,
    y: 200,
    radius: 25,
    color: "orange",
    speed: 5
};

function drawCircle() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);  //Limpar o canvas.
    ctx.beginPath();
    ctx.arc(circle.x, circle.y, circle.radius, 0, Math.PI * 2);
    ctx.fillStyle = circle.color;
    ctx.fill();
    ctx.closePath();
}

function moveCircle(event) {
    if (event.key === "ArrowUp" && circle.y - circle.radius > 0) {
        circle.y -= circle.speed;
    }
    else if (event.key === "ArrowDown" && circle.y + circle.radius < canvas.height) {
        circle.y += circle.speed;
    }
    else if (event.key === "ArrowLeft" && circle.x - circle.radius > 0) {
        circle.x -= circle.speed;
    }
    else if (event.key === "ArrowRight" && circle.x + circle.radius < canvas.width) {
        circle.x += circle.speed;
    }
    drawCircle();
}

window.addEventListener('keydown', moveCircle);
drawCircle();
