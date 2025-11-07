const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Retângulo
ctx.fillStyle = 'red';
ctx.fillRect(50, 50, 100, 60);

// Linha
ctx.beginPath();
ctx.moveTo(200, 50);
ctx.lineTo(300, 110);
ctx.strokeStyle = 'green';
ctx.stroke();

//  'Arco"
ctx.beginPath();
ctx.arc(400, 80, 30, 0, Math.PI * 2); // Cîrculo
ctx.fillStyle = 'blue';
ctx.fill();
ctx.strokeStyle = 'black';
ctx.stroke();
