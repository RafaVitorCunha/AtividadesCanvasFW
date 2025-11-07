const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

let isDragging = false;

canvas.addEventListener('mousedown', () => {
    isDragging = true;
});

canvas.addEventListener('mouseup', () => {
    isDragging = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

canvas.addEventListener('mousemove', (event) => {
    if (!isDragging) return;

    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Linha do meio até o mouse
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, canvas.height / 2);
    ctx.lineTo(mouseX, mouseY);
    ctx.strokeStyle = 'black';
    ctx.stroke();


    ctx.fillStyle = 'rgba(0, 150, 255, 0.5)'; //   Retângulo
    ctx.fillRect(mouseX, mouseY, 50, 30);
});
