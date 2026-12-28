// Les liens ouvrent directement les photos si JavaScript est désactivé.
(() => {
    const gallery = document.querySelector('.gallery');
    const filters = gallery.querySelector('.tags-bar');
    const cells = [...gallery.querySelectorAll('[data-gallery-tag]')];
    const viewer = document.querySelector('#viewer');
    let current;

    filters.hidden = false;
    filters.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        const tag = button.dataset.filter;
        for (const filter of filters.querySelectorAll('button')) {
            filter.setAttribute('aria-pressed', String(filter === button));
        }
        for (const cell of cells) {
            cell.hidden = tag !== 'Tous' && cell.dataset.galleryTag !== tag;
        }
    });

    if (!viewer.showModal) return;

    function display(cell) {
        current = cell;
        const image = new Image();
        image.alt = cell.querySelector('img').alt;
        image.src = cell.querySelector('a').href;
        viewer.querySelector('.photo').replaceChildren(image);
        viewer.querySelector('[role="status"]').textContent = image.alt;
    }

    function move(step) {
        const visible = cells.filter(cell => !cell.hidden);
        const index = (visible.indexOf(current) + step + visible.length) % visible.length;
        display(visible[index]);
    }

    gallery.addEventListener('click', event => {
        const link = event.target.closest('.enlarge');
        if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        display(link.closest('[data-gallery-tag]'));
        viewer.showModal();
    });

    viewer.querySelector('.mg-prev').addEventListener('click', () => move(-1));
    viewer.querySelector('.mg-next').addEventListener('click', () => move(1));
    viewer.querySelector('.close-viewer').addEventListener('click', () => viewer.close());
    viewer.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') move(-1);
        if (event.key === 'ArrowRight') move(1);
    });
    viewer.addEventListener('click', event => {
        if (event.target === viewer) viewer.close();
    });
})();
