// 1. DOM
const modal = document.getElementById("modal");
const texto = document.getElementById("text-modal");
const btnSi = document.getElementById("button-si");
const botonNo = document.getElementById("button-no");
const cerrar = document.getElementById("cerrar");
const container = document.querySelector(".buttons-modal-content");
const imgContent = document.getElementById("img-modal");

// 2. Estado
let aceptarPresionado = false;
let contador = 1;

let ultimaX = 0;
let ultimaY = 0;

let timeoutSi = null;
let timeoutMovimiento = null;

const margen = 20;

// 3. Música
let player;
let musicaIniciada = false;


function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
    height: '0',
    width: '0',
    videoId: 'pCkYhjNCuMM',
    playerVars: {
        autoplay: 0,
        controls: 0
    }
    });
}

function iniciarMusica() {
    if (!musicaIniciada && player) {
        player.playVideo();
        musicaIniciada = true;
    }
}

// 4. Modal
function abrirModal() {
    modal.classList.add("active");
    iniciarMusica();
}

document.addEventListener("keydown", abrirModal, { once: true });
document.addEventListener("touchstart", abrirModal, { once: true });

// 5. Botón SI
btnSi.addEventListener('click', accionSi);

function accionSi() {
    aceptarPresionado = true;

    botonNo.style.transform = `translate(0, 0)`;
    imgContent.src = "https://i.pinimg.com/originals/32/41/64/3241645fbd43fbd0dd31325a3f537dad.gif";
    texto.textContent = "SIIIIII";

    timeoutSi = setTimeout(() => {
        imgContent.src = "https://i.pinimg.com/originals/2c/64/fa/2c64fa48975088628c557c586fc01a01.gif";
        texto.textContent = "PREPARATE";

        setTimeout(() => {
        imgContent.src = "https://i.pinimg.com/originals/83/72/bf/8372bf545abd268c74ac1bd48f609ce1.gif";
        texto.textContent = "TE AMO";
        }, 4000);

    }, 4000);
}

// 6. Botón NO (movimiento)
container.addEventListener("pointermove", moverBotonNo);

function moverBotonNo(e) {
    if (aceptarPresionado) return;

    clearTimeout(timeoutSi);

    const rect = botonNo.getBoundingClientRect();

    const botonX = rect.left + rect.width / 2;
    const botonY = rect.top + rect.height / 2;

    const deltaX = botonX - e.clientX;
    const deltaY = botonY - e.clientY;

    const distancia = Math.hypot(deltaX, deltaY);

    if (distancia >= 100 || distancia === 0) return;

    const fuerza = 150;
    const moveX = (deltaX / distancia) * fuerza;
    const moveY = (deltaY / distancia) * fuerza;

    const limiteX = window.innerWidth / 2 - rect.width / 2 - margen;
    const limiteY = window.innerHeight / 2 - rect.height / 2 - margen;

    const xFinal = Math.max(-limiteX, Math.min(moveX, limiteX));
    const yFinal = Math.max(-limiteY, Math.min(moveY, limiteY));

    if (xFinal === ultimaX && yFinal === ultimaY) return;

    botonNo.style.transform = `translate(${xFinal}px, ${yFinal}px)`;
    ultimaX = xFinal;
    ultimaY = yFinal;

    cambiarImagenPorEstado();
}


function cambiarImagenPorEstado() {
    clearTimeout(timeoutMovimiento);

    timeoutMovimiento = setTimeout(() => {
        const estados = [
        ["AAAA!", "https://i.pinimg.com/736x/49/e5/78/49e5780760e4943804eca70bf706c02c.jpg"],
        ["BUENOO", "https://i.pinimg.com/originals/75/46/f3/7546f318e770bcc03c5f799b5a3b0613.gif"],
        ["SEGURO", "https://i.pinimg.com/originals/29/19/ce/2919cef7d0578c671a1a9be82c97d83e.gif"],
        ["AIÑÑ!", "https://i.pinimg.com/originals/96/df/0d/96df0d4ffbe1389798cf82a43acfd270.gif"],
        ["SOLOO", "https://i.pinimg.com/originals/64/14/40/6414409adb5d8ef8957ace623b1fe8da.gif"]
        ];

        const [textoBtn, img] = estados[contador - 1];

        botonNo.textContent = textoBtn;
        imgContent.src = `${img}`;

        contador = contador % estados.length + 1;
    }, 200);
}


