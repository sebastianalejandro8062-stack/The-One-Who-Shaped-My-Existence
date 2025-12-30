/* ===== ELEMENTOS ===== */

const mariposa = document.getElementById("cursor-img");

const primerCap   = document.getElementById("primerCap");
const segundoCap  = document.getElementById("segundoCap");
const tercerCap   = document.getElementById("tercerCap");
const cuartoCap   = document.getElementById("cuartoCap");
const quintoCap   = document.getElementById("quintoCap");
const sextoCap    = document.getElementById("sextoCap");
const septimoCap  = document.getElementById("septimoCap");
const octavoCap = document.getElementById("octavoCapitulo")

const audios = [
    primerCap,
    segundoCap,
    tercerCap,
    cuartoCap,
    quintoCap,
    sextoCap,
    septimoCap,
    octavoCap
];

/* ===== VOLUMEN INICIAL ===== */

audios.forEach(a => {
    a.volume = 1;
    a.loop = true;
});

/* ===== MARIPOSA ===== */

let mouseX = 0, mouseY = 0;
let posX = 0, posY = 0;
let lastMouseX = 0;

document.addEventListener("mousemove", e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animar() {
    posX += (mouseX - posX) * 0.05;
    posY += (mouseY - posY) * 0.05;

    const direccion = mouseX - lastMouseX;
    const flip = direccion < 0 ? -1 : 1;

    mariposa.style.left = posX + "px";
    mariposa.style.top  = posY + "px";
    mariposa.style.transform = `translate(-50%, -50%) scaleX(${flip})`;

    lastMouseX = mouseX;
    requestAnimationFrame(animar);
}

animar();

/* ===== AUDIO FADE (CORREGIDO) ===== */

function fadeOut(audio) {
    if (audio._fade) clearInterval(audio._fade);

    audio._fade = setInterval(() => {
        if (audio.volume > 0.05) {
            audio.volume -= 0.05;
        } else {
            audio.volume = 0;
            audio.pause();
            clearInterval(audio._fade);
        }
    }, 60);
}

function fadeIn(audio, otrosAudios = []) {
    otrosAudios.forEach(a => {
        if (a._fade) clearInterval(a._fade);
        a.pause();
        a.volume = 0;
    });

    if (audio._fade) clearInterval(audio._fade);

    audio.volume = 0;

    audio.play().catch(() => {});

    audio._fade = setInterval(() => {
        if (audio.volume < 0.95) {
            audio.volume += 0.05;
        } else {
            audio.volume = 1;
            clearInterval(audio._fade);
        }
    }, 60);
}

/* ===== INTERSECTION OBSERVERS ===== */

function crearObserver(selector, clase, audio, otrosAudios) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            const section = entry.target.closest(clase);

            if (!entry.isIntersecting) {
                section.classList.add("oculto");
                section.classList.remove("activo");
                fadeOut(audio);
            } else {
                section.classList.remove("oculto");
                section.classList.add("activo");
                fadeIn(audio, otrosAudios);
            }
        });
    }, { threshold: 0.01 });

    document.querySelectorAll(selector).forEach(el => observer.observe(el));
}

/* ===== OBSERVERS ===== */

crearObserver("#primero",  ".primerCapitulo",  primerCap,  [segundoCap, tercerCap, cuartoCap, quintoCap, sextoCap, septimoCap]);
crearObserver("#segundo",  ".segundoCapitulo", segundoCap, [primerCap, tercerCap, cuartoCap, quintoCap, sextoCap, septimoCap]);
crearObserver("#tercero",  ".tercerCapitulo",  tercerCap,  [primerCap, segundoCap, cuartoCap, quintoCap, sextoCap, septimoCap]);
crearObserver("#cuarto",   ".cuartoCapitulo",  cuartoCap,  [primerCap, segundoCap, tercerCap, quintoCap, sextoCap, septimoCap]);
crearObserver("#quinto",   ".quintoCapitulo",  quintoCap,  [primerCap, segundoCap, tercerCap, cuartoCap, sextoCap, septimoCap]);
crearObserver("#sexto",    ".sextoCapitulo",   sextoCap,   [primerCap, segundoCap, tercerCap, cuartoCap, quintoCap, septimoCap]);
crearObserver("#septimo",  ".septimoCapitulo", septimoCap, [primerCap, segundoCap, tercerCap, cuartoCap, quintoCap, sextoCap]);
crearObserver("#all",  ".octavoCapitulo", octavoCap, [primerCap, segundoCap, tercerCap, cuartoCap, quintoCap, sextoCap, septimoCap]);

/* ===== INICIO ===== */

function inicio() {
    window.scrollTo({
        top: 0,
        left: 0
    });
}

window.addEventListener("load", inicio);
