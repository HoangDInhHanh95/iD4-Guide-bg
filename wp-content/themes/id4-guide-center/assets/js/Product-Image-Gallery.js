// hình ảnh product

const mang1 = 'http://localhost/iD4Center/wp-content/uploads/2025/08/MHDPT-1.png';
const mang2 = 'http://localhost/iD4Center/wp-content/uploads/2025/08/MHDPT-2@4x.png';

document.addEventListener('DOMContentLoaded', function() {
    const imageSources = [
        mang1, mang2, mang1, mang2, mang1, mang2, mang1, mang2,
    ];

    let currentImageIndex = 0;
    const mainImage = document.getElementById('id4-main-image');
    const thumbnailsList = document.getElementById('thumbnails-list');
    const thumbnailsScrollContainer = document.getElementById('thumbnails-scroll-container');
    const light_box = document.getElementById('my-light_box');
    const light_boxImage = document.getElementById('light_box-image');
    const closeButton = document.getElementById('light_box-close');
    const zoomIcon = document.getElementById('zoom-icon');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const light_boxPrevBtn = document.getElementById('light_box-prev-btn');
    const light_boxNextBtn = document.getElementById('light_box-next-btn');

    function generatethumbnailss() {
        thumbnailsList.innerHTML = '';
        imageSources.forEach((src, index) => {
            const thumb = document.createElement('img');
            thumb.src = src;
            thumb.alt = `Ảnh thu nhỏ ${index + 1}`;
            thumb.className = 'thumbnails';
            thumb.dataset.index = index;
            const thumbWrapper = document.createElement('div');
            thumbWrapper.dataset.index = index;
            thumbWrapper.appendChild(thumb);
            thumbnailsList.appendChild(thumbWrapper);
        });
    }

    function updateMainImage(index) {
        currentImageIndex = index;
        mainImage.src = imageSources[currentImageIndex];
        document.querySelectorAll('.thumbnails').forEach(thumb => {
            const isActive = parseInt(thumb.dataset.index) === currentImageIndex;
            thumb.classList.toggle('active', isActive);
            if (isActive) {
                thumb.parentElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest',
                    inline: 'center'
                });
            }
        });
    }

    function navigateGallery(direction) {
        let newIndex = currentImageIndex + direction;
        if (newIndex < 0) newIndex = imageSources.length - 1;
        else if (newIndex >= imageSources.length) newIndex = 0;
        updateMainImage(newIndex);
    }

    function openlight_box() {
        document.body.appendChild(light_box);
        light_boxImage.src = imageSources[currentImageIndex];
        light_box.classList.add('show');
    }

    function closelight_box() {
        light_box.classList.remove('show');
    }

    function navigatelight_box(direction) {
        let newIndex = currentImageIndex + direction;
        if (newIndex < 0) newIndex = imageSources.length - 1;
        else if (newIndex >= imageSources.length) newIndex = 0;

        currentImageIndex = newIndex;
        light_boxImage.src = imageSources[currentImageIndex];
        updateMainImage(currentImageIndex);
    }

    thumbnailsList.addEventListener('click', e => {
        const target = e.target.closest('div[data-index]');
        if (target) {
            if (!thumbnailsScrollContainer.classList.contains('is-dragging')) {
                updateMainImage(parseInt(target.dataset.index));
            }
        }
    });

    prevBtn.addEventListener('click', () => navigateGallery(-1));
    nextBtn.addEventListener('click', () => navigateGallery(1));
    zoomIcon.addEventListener('click', openlight_box);
    mainImage.addEventListener('click', openlight_box);
    closeButton.addEventListener('click', closelight_box);
    light_box.addEventListener('click', e => (e.target === light_box) && closelight_box());
    document.addEventListener('keydown', e => (e.key === "Escape") && closelight_box());
    light_boxPrevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        navigatelight_box(-1);
    });
    light_boxNextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        navigatelight_box(1);
    });

    let isDown = false;
    let startX;
    let scrollLeft;

    thumbnailsScrollContainer.addEventListener('mousedown', (e) => {
        isDown = true;
        thumbnailsScrollContainer.classList.add('active');
        thumbnailsScrollContainer.classList.remove('is-dragging');
        startX = e.pageX - thumbnailsScrollContainer.offsetLeft;
        scrollLeft = thumbnailsScrollContainer.scrollLeft;
    });
    thumbnailsScrollContainer.addEventListener('mouseleave', () => {
        isDown = false;
        thumbnailsScrollContainer.classList.remove('active');
    });
    thumbnailsScrollContainer.addEventListener('mouseup', () => {
        isDown = false;
        thumbnailsScrollContainer.classList.remove('active');
        setTimeout(() => thumbnailsScrollContainer.classList.remove('is-dragging'), 50);
    });
    thumbnailsScrollContainer.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        thumbnailsScrollContainer.classList.add('is-dragging');
        const x = e.pageX - thumbnailsScrollContainer.offsetLeft;
        const walk = (x - startX) * 2;
        thumbnailsScrollContainer.scrollLeft = scrollLeft - walk;
    });

    generatethumbnailss();
    updateMainImage(0);
});