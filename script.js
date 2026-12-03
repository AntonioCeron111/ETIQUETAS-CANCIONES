const tarjetas = document.querySelectorAll(".tarjeta");
const modal = document.getElementById("modal");
const cerrar = document.getElementById("cerrar");
const titulo = document.getElementById("modal-titulo");
const artista = document.getElementById("modal-artista");
const spotify = document.getElementById("spotify");
const youtube = document.getElementById("youtube");

// Abrir modal al hacer clic en una tarjeta
tarjetas.forEach((tarjeta) => {
    tarjeta.addEventListener("click", () => {
        titulo.textContent = tarjeta.dataset.titulo;
        artista.textContent = tarjeta.dataset.artista;
        spotify.src = tarjeta.dataset.spotify;
        youtube.src = tarjeta.dataset.youtube;
        modal.classList.add("activo");
    });
});

// Cerrar modal y detener audio/video (se borra el src)
function cerrarModal() {
    modal.classList.remove("activo");
    spotify.src = "";
    youtube.src = "";
}

cerrar.addEventListener("click", cerrarModal);

// Cerrar al hacer clic fuera del contenido
modal.addEventListener("click", (e) => {
    if (e.target === modal) cerrarModal();
});

// Cerrar con la tecla Escape
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrarModal();
});
