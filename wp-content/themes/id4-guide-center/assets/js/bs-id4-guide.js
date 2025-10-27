function DNBS_iD4_init() {
    const container = document.querySelector('.DNBS-iD4');
    if (!container) return;

    const DNBS_iD4_autoplayDelay = 3000;

    container.style.setProperty('--id4-autoplay-delay', (DNBS_iD4_autoplayDelay / 1000) + 's');

    const DNBS_iD4_swiper = new Swiper('.DNBS-iD4__swiper', {
        speed: 500,
        loop: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        spaceBetween: 24,

        autoplay: {
            delay: DNBS_iD4_autoplayDelay,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        },
        pagination: {
            el: '.DNBS-iD4__pagination',
            clickable: true,
        },
    });

    const DNBS_iD4_controlButton = container.querySelector('.DNBS-iD4__autoplay-control');
    if (DNBS_iD4_controlButton) {
        DNBS_iD4_controlButton.addEventListener('click', () => {
            if (DNBS_iD4_swiper.autoplay.running) {
                DNBS_iD4_swiper.autoplay.stop();
            } else {
                DNBS_iD4_swiper.autoplay.start();
            }
        });

        DNBS_iD4_swiper.on('autoplayStart', () => {
            DNBS_iD4_controlButton.classList.remove('paused');
            DNBS_iD4_controlButton.classList.add('playing');
            document.querySelector('.DNBS-iD4-container').classList.remove('autoplay-paused'); // Corrected parent selector
        });

        DNBS_iD4_swiper.on('autoplayStop', () => {
            DNBS_iD4_controlButton.classList.remove('playing');
            DNBS_iD4_controlButton.classList.add('paused');
            document.querySelector('.DNBS-iD4-container').classList.add('autoplay-paused'); // Corrected parent selector
        });
    }
}
document.addEventListener('DOMContentLoaded', DNBS_iD4_init);


// chỉ số chay
document.addEventListener('DOMContentLoaded', function() {
    /**
     * Hàm thực hiện hiệu ứng đếm số
     * @param {HTMLElement} element - Phần tử span chứa con số
     * @param {number} duration - Thời gian hoàn thành hiệu ứng (ms)
     */
    function animateCounter(element, duration = 2000) {
        const target = +element.getAttribute('data-target');
        let current = 0;
        const increment = target / (duration / 16); // Tính toán mức tăng cho mỗi khung hình (khoảng 60fps)

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.innerText = Math.ceil(current).toLocaleString('en-US'); // làm tròn lên và định dạng số
                requestAnimationFrame(updateCounter); // Gọi lại hàm ở khung hình tiếp theo
            } else {
                element.innerText = target.toLocaleString('en-US'); // Đảm bảo số cuối cùng chính xác
            }
        };

        requestAnimationFrame(updateCounter);
    }

    // Sử dụng Intersection Observer để chỉ kích hoạt hiệu ứng khi người dùng cuộn tới
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Nếu component xuất hiện trong màn hình
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('.id4-chi-so__number');
                counters.forEach(counter => animateCounter(counter));

                // Ngừng theo dõi sau khi đã kích hoạt để tiết kiệm tài nguyên
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 // Kích hoạt khi 10% component được nhìn thấy
    });

    // Bắt đầu theo dõi component
    const counterSection = document.querySelector('.id4-chi-so');
    if (counterSection) {
        observer.observe(counterSection);
    }
});