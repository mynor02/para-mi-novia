const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const main = document.getElementById("main");
const success = document.getElementById("success");
const heartsContainer = document.getElementById("heartsContainer");
const buttonsContainer = document.querySelector(".buttons");

let noClicks = 0;
let yesScale = 1;

noBtn.addEventListener("click", () => {
    noClicks++;

    // Convertimos a fixed SOLO cuando se mueve
    noBtn.style.position = "fixed";
    noBtn.style.zIndex = "9999";

    // mover NO dentro de la pantalla
    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY+ "px";

    // encoger NO
    const noScale = Math.max(1 - noClicks * 0.12, 0.4);
    noBtn.style.transform = `scale(${noScale})`;

    // agrandar SOLO el SÍ (sin moverlo)
    yesScale += 0.4;
    yesBtn.style.transform = `scale(${yesScale})`;

    // cuando el NO muere
    if (noClicks >= 6) {
        noBtn.remove();

        // Centrar y subir el SÍ
        yesBtn.style.position = "fixed";
        yesBtn.style.left = "50%";
        yesBtn.style.top = "50%";
        yesBtn.style.transform = "translate(-50%, -50%) scale(4)";
        yesBtn.style.zIndex = "9999";
    }
});

yesBtn.addEventListener("click", () => {
    activateLoveMode();
    main.classList.add("hidden");
    success.classList.remove("hidden");
});

function activateLoveMode() {
    document.body.classList.add("love-bg");

    setInterval(() => {
        createHeart();
    }, 300);
}

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "💗";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 20 + 20) + "px";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}