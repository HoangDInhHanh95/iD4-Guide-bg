// 
function initId4ImageMHDPT() {
    const container = document.querySelector('.id4-image-MHDPT');
    if (!container) return;

    const swiper = new Swiper('.id4-image-MHDPT__swiper', {

        speed: 500,
        loop: true,

        centeredSlides: true,
        slidesPerView: 'auto',

        spaceBetween: 24,

        // >>> THÊM DÒNG NÀY <<<
        autoHeight: true,

        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        },
        pagination: {
            el: '.id4-image-MHDPT__pagination',
            clickable: true,
        },
    });


    const controlButton = container.querySelector('.id4-image-MHDPT__autoplay-control');

    if (controlButton) {
        controlButton.addEventListener('click', () => {
            if (swiper.autoplay.running) {
                swiper.autoplay.stop();
            } else {
                swiper.autoplay.start();
            }
        });

        swiper.on('autoplayStart', () => {
            controlButton.classList.remove('paused');
            controlButton.classList.add('playing');
            container.classList.remove('autoplay-paused');
        });

        swiper.on('autoplayStop', () => {
            controlButton.classList.remove('playing');
            controlButton.classList.add('paused');
            container.classList.add('autoplay-paused');
        });
    }
}

document.addEventListener('DOMContentLoaded', initId4ImageMHDPT);