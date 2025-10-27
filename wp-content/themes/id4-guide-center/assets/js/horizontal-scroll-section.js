 function init_id_4_stacktable_guide_slide() {
     const container = document.querySelector('.id-4-stacktable-guide-slide');

     if (!container) return;


     const id_4_stacktable_guide_slide_autoplayDelay = 3000;


     container.style.setProperty('--id4-autoplay-delay', (id_4_stacktable_guide_slide_autoplayDelay / 1000) + 's');


     const id_4_stacktable_guide_slide_swiper = new Swiper('.id-4-stacktable-guide-slide__swiper', {
         speed: 500,
         loop: true,
         centeredSlides: true,
         slidesPerView: 'auto',
         spaceBetween: 24,

         autoplay: {
             delay: id_4_stacktable_guide_slide_autoplayDelay,
             disableOnInteraction: false,
             pauseOnMouseEnter: true,

         },
         pagination: {
             el: '.id-4-stacktable-guide-slide__pagination',
             clickable: true,

         },

     });


     const id_4_stacktable_guide_slide_controlButton = container.querySelector('.id-4-stacktable-guide-slide__autoplay-control');


     if (id_4_stacktable_guide_slide_controlButton) {
         id_4_stacktable_guide_slide_controlButton.addEventListener('click', () => {
             if (id_4_stacktable_guide_slide_swiper.autoplay.running) {
                 id_4_stacktable_guide_slide_swiper.autoplay.stop();

             } else {
                 id_4_stacktable_guide_slide_swiper.autoplay.start();
             }
         });


         id_4_stacktable_guide_slide_swiper.on('autoplayStart', () => {
             id_4_stacktable_guide_slide_controlButton.classList.remove('paused');
             id_4_stacktable_guide_slide_controlButton.classList.add('playing');
             container.classList.remove('autoplay-paused');
         });


         id_4_stacktable_guide_slide_swiper.on('autoplayStop', () => {
             id_4_stacktable_guide_slide_controlButton.classList.remove('playing');
             id_4_stacktable_guide_slide_controlButton.classList.add('paused');
             container.classList.add('autoplay-paused');
         });
     }
 }
 document.addEventListener('DOMContentLoaded', init_id_4_stacktable_guide_slide);