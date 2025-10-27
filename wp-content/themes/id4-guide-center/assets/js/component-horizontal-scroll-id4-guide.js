function init_id_4_guide() {
    const container = document.querySelector('.id-guide');


    if (!container) return;



    const id_4_guide_autoplayDelay = 3000;



    container.style.setProperty('--id4-autoplay-delay', (id_4_guide_autoplayDelay / 1000) + 's');
    const id_4_guide_swiper = new Swiper('.id-guide__swiper', {
        speed: 500,
        loop: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        spaceBetween: 24,

        autoplay: {
            delay: id_4_guide_autoplayDelay,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,


        },
        pagination: {
            el: '.id-guide__pagination',
            clickable: true,


        },


    });

    const id_4_guide_controlButton = container.querySelector('.id-guide__autoplay-control');
    if (id_4_guide_controlButton) {
        id_4_guide_controlButton.addEventListener('click', () => {
            if (id_4_guide_swiper.autoplay.running) {
                id_4_guide_swiper.autoplay.stop();

            } else {
                id_4_guide_swiper.autoplay.start();
            }
        });

        id_4_guide_swiper.on('autoplayStart', () => {
            id_4_guide_controlButton.classList.remove('paused');
            id_4_guide_controlButton.classList.add('playing');
            container.classList.remove('autoplay-paused');
            M
        });



        id_4_guide_swiper.on('autoplayStop', () => {
            id_4_guide_controlButton.classList.remove('playing');
            id_4_guide_controlButton.classList.add('paused');
            container.classList.add('autoplay-paused');
        });
    }
}
document.addEventListener('DOMContentLoaded', init_id_4_guide);