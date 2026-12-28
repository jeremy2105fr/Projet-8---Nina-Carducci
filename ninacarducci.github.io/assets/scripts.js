// Conserver le carrousel Bootstrap et permettre de suspendre son défilement.
(() => {
    const root = document.querySelector('.carousel');
    const button = root.querySelector('.playback');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const slides = new Carousel(root, { interval: 5000, pause: false });
    let playing = !motion.matches;

    function setPlayback(active) {
        playing = active;
        if (active) slides.cycle();
        else slides.pause();
        button.setAttribute('aria-label', active ? 'Suspendre le diaporama' : 'Lire le diaporama');
        button.firstElementChild.textContent = active ? 'Ⅱ' : '▶';
    }

    button.hidden = false;
    setPlayback(playing);
    button.addEventListener('click', () => setPlayback(!playing));
    root.addEventListener('focusin', event => {
        if (event.target !== button || event.target.matches(':focus-visible')) setPlayback(false);
    });
    root.addEventListener('mouseenter', () => slides.pause());
    root.addEventListener('mouseleave', () => { if (playing) slides.cycle(); });
    motion.addEventListener('change', () => setPlayback(false));
})();
