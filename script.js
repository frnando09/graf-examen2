const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const btnJugar = document.getElementById('btn-jugar');
const menu = document.getElementById('menu-inicio');
const ui = document.getElementById('ui-juego');
const contadorTxt = document.getElementById('contador');
const tiempoTxt = document.getElementById('tiempo');
const audio = document.getElementById('bgMusic');

let score = 0;
let items = [];
let gameRunning = false;
let tiempo = 120; // 2 minutos

// 🐦 Varias imágenes
const imagenes = [
    'assets/pajaro.png',
    'assets/pajaro2.png',
    'assets/cuervo.png',
    'assets/rojo.png'
];

// Clase
class MountainObject {
    constructor() {
        this.init();
    }

    init() {
        this.size = 50;
        this.x = Math.random() * (canvas.width - this.size);
        this.y = Math.random() * (canvas.height - this.size);

        this.speed = Math.random() * 2 + 1;

        // Dirección SIEMPRE activa
        this.dx = (Math.random() > 0.5 ? 1 : -1) * this.speed;
        this.dy = (Math.random() > 0.5 ? 1 : -1) * this.speed;

        // Imagen aleatoria
        this.img = new Image();
        const randomImg = imagenes[Math.floor(Math.random() * imagenes.length)];
        this.img.src = randomImg;
    }

    draw() {
        ctx.drawImage(this.img, this.x, this.y, this.size, this.size);
    }

    update() {
        this.x += this.dx;
        this.y += this.dy;

        // Rebote horizontal
        if (this.x <= 0 || this.x >= canvas.width - this.size) {
            this.dx *= -1;
        }

        // Rebote vertical
        if (this.y <= 0 || this.y >= canvas.height - this.size) {
            this.dy *= -1;
        }
    }
}

// Crear objetos
function createItems() {
    items = [];
    for (let i = 0; i < 25; i++) {
        items.push(new MountainObject());
    }
}

// ⏱️ Temporizador
function iniciarTiempo() {
    const intervalo = setInterval(() => {
        if (!gameRunning) {
            clearInterval(intervalo);
            return;
        }

        tiempo--;
        tiempoTxt.innerText = tiempo;

        if (tiempo <= 0) {
            gameRunning = false;
            clearInterval(intervalo);
            alert("⏰ Tiempo terminado. Puntuación: " + score);
        }
    }, 1000);
}

// Iniciar juego
btnJugar.addEventListener('click', () => {
    menu.classList.add('d-none');
    canvas.classList.remove('d-none');
    ui.classList.remove('d-none');

    score = 0;
    tiempo = 120;
    contadorTxt.innerText = score;

    gameRunning = true;

    audio.play();
    createItems();
    iniciarTiempo();
    requestAnimationFrame(updateGame);
});

// Click
canvas.addEventListener('mousedown', (e) => {
    if (!gameRunning) return;

    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    items.forEach(item => {
        if (
            mx > item.x &&
            mx < item.x + item.size &&
            my > item.y &&
            my < item.y + item.size
        ) {
            // 🔥 SOLO se reposiciona (no desaparece)
            item.init();

            score++;
            contadorTxt.innerText = score;
        }
    });
});

// Loop
function updateGame() {
    if (!gameRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    items.forEach(item => {
        item.update();
        item.draw();
    });

    requestAnimationFrame(updateGame);
}