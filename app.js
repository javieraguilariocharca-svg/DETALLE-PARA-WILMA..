// Música por página: ambiente acústico en inicio/carta/jardín y Yellow en la página final.
const pagina = document.body.dataset.page;
const botonMusica = document.getElementById("musicButton");
const musicaAmbiente = document.getElementById("musicaAmbiente");
const musicaFinal = document.getElementById("musicaFinal");
const audioActivo = pagina === "final" ? musicaFinal : musicaAmbiente;

function actualizarBoton() {
    if (!botonMusica || !audioActivo) return;
    botonMusica.textContent = audioActivo.paused ? "♪ Música" : "Ⅱ Pausar música";
}

async function iniciarAudio() {
    if (!audioActivo) return;
    try {
        // Se intenta desde que carga cada página, sin exigir pulsar "Comenzar".
        await audioActivo.play();
        actualizarBoton();
    } catch (error) {
        // Algunos navegadores bloquean el autoplay con sonido.
        // En ese caso se inicia con la primera interacción normal con la página.
        console.info("El navegador bloqueó el inicio automático; se reintentará al primer toque.");
    }
}

if (audioActivo) {
    audioActivo.volume = 0.78;
    if (audioActivo.readyState >= 2) iniciarAudio();
    else audioActivo.addEventListener("canplay", iniciarAudio, { once: true });

    const reintentar = () => {
        iniciarAudio();
        window.removeEventListener("pointerdown", reintentar);
        window.removeEventListener("keydown", reintentar);
        window.removeEventListener("touchstart", reintentar);
    };
    window.addEventListener("pointerdown", reintentar, { once: true });
    window.addEventListener("keydown", reintentar, { once: true });
    window.addEventListener("touchstart", reintentar, { once: true });
    audioActivo.addEventListener("play", actualizarBoton);
    audioActivo.addEventListener("pause", actualizarBoton);
}

if (botonMusica && audioActivo) {
    botonMusica.addEventListener("click", async () => {
        if (audioActivo.paused) {
            await iniciarAudio();
        } else {
            audioActivo.pause();
            actualizarBoton();
        }
    });
}

const botonComenzar = document.getElementById("comenzar");
if (botonComenzar) {
    botonComenzar.addEventListener("click", () => {
        iniciarAudio();
        document.querySelector(".mensaje-graduacion")?.scrollIntoView({ behavior: "smooth" });
    });
}

// Abrir carta
const botonAbrirCarta = document.getElementById("abrirCarta");
const cartaTexto = document.getElementById("cartaTexto");
if (botonAbrirCarta && cartaTexto) {
    botonAbrirCarta.addEventListener("click", () => {
        cartaTexto.classList.toggle("abierta");
        const abierta = cartaTexto.classList.contains("abierta");
        botonAbrirCarta.textContent = abierta ? "Cerrar mi carta" : "Abrir mi carta ♡";
        if (abierta) cartaTexto.scrollIntoView({ behavior: "smooth", block: "center" });
    });
}

// El audio Yellow ya comienza al entrar a final.html; abrir el texto no lo reinicia.
const botonAbrirFinal = document.getElementById("abrirFinal");
const mensajeFinal = document.getElementById("mensajeFinal");
if (botonAbrirFinal && mensajeFinal) {
    botonAbrirFinal.addEventListener("click", () => {
        mensajeFinal.classList.toggle("abierto");
        const abierto = mensajeFinal.classList.contains("abierto");
        botonAbrirFinal.textContent = abierto ? "Cerrar mensaje" : "Abrir mensaje secreto ♡";
        if (abierto) mensajeFinal.scrollIntoView({ behavior: "smooth", block: "center" });
    });
}

// Estrellas brillantes
const contenedorEstrellas = document.getElementById("estrellas");
if (contenedorEstrellas) {
    for (let i = 0; i < 75; i++) {
        const estrella = document.createElement("span");
        estrella.className = "estrella";
        estrella.textContent = Math.random() > 0.5 ? "✦" : "✧";
        estrella.style.left = Math.random() * 100 + "%";
        estrella.style.top = Math.random() * 100 + "%";
        estrella.style.fontSize = (Math.random() * 10 + 5) + "px";
        estrella.style.animationDelay = Math.random() * 5 + "s";
        estrella.style.animationDuration = (Math.random() * 3 + 2) + "s";
        contenedorEstrellas.appendChild(estrella);
    }
}

// Pétalos flotantes
const contenedorPetalos = document.getElementById("petalos");
function crearPetalo() {
    if (!contenedorPetalos) return;
    const petalo = document.createElement("span");
    petalo.className = "petalo";
    petalo.textContent = ["✿", "❀", "♡"][Math.floor(Math.random() * 3)];
    petalo.style.left = Math.random() * 100 + "%";
    petalo.style.fontSize = (Math.random() * 13 + 10) + "px";
    petalo.style.animationDuration = (Math.random() * 7 + 7) + "s";
    contenedorPetalos.appendChild(petalo);
    setTimeout(() => petalo.remove(), 15000);
}
if (contenedorPetalos) setInterval(crearPetalo, 700);

// Aparición suave de tarjetas al desplazarse
const elementosRevelar = document.querySelectorAll(".revelar");
if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visible");
                observador.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.12 });
    elementosRevelar.forEach((elemento) => observador.observe(elemento));
} else {
    elementosRevelar.forEach((elemento) => elemento.classList.add("visible"));
}
