const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

let rect = {
    x: 0,
    y: 100,
    width: 80,
    height: 40,
    color: 'purple',
    dx: 4
};

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = rect.color;
    ctx.fillRect(rect.x, rect.y, rect.width, rect.height);

    rect.x += rect.dx;

    if (rect.x + rect.width > canvas.width || rect.x < 0) {
        rect.dx = -rect.dx;
    }

    requestAnimationFrame(animate);
}

animate();
