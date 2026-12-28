// Titelfilm mit Knopf zum Anhalten. Bei „Bewegung reduzieren“ bleibt das Standbild stehen.
const film = document.querySelector(".film");
const button = document.querySelector(".film-button");
const show = () => {
    button.setAttribute("aria-label", film.paused ? button.dataset.play : button.dataset.stop);
    button.querySelector("path").setAttribute("d", film.paused ? "M4 2l10 6-10 6z" : "M3 2h4v12H3zM9 2h4v12H9z");
};
film.addEventListener("play", show);
film.addEventListener("pause", show);
button.addEventListener("click", () => (film.paused ? film.play() : film.pause()));
button.hidden = false;
show();
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) film.play().catch(() => {});
