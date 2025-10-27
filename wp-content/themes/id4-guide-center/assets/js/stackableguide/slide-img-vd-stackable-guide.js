document.addEventListener('DOMContentLoaded', function () {
    const id4_img_stackable_guide_slideData = [{
        title: "1. Máng hướng dẫn phẫu thuật định vị máng hạ xương",
        points: [
            "Máng được cố định vào răng hoặc mô mềm hàm trên và hàm dưới tùy theo từng trường hợp.",
            "Được kết nối và cố định với máng hạ xương bằng chốt chặn giúp cho quá trình khoan đặt Anchor Pin được chắc chắn và chính xác"
        ],
        image: "http://localhost/iD4Center/wp-content/uploads/2025/09/MHDPT-stackable-guide@4x.png",
        videoThumbnail: "http://localhost/iD4Center/wp-content/uploads/2025/09/MHDPT-stackable-guide@4x.png",
        videoSrc: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        backgroundImage: "http://localhost/iD4Center/wp-content/uploads/2025/09/bg-name-card-stackable-guide-1.png",
        mobileBackgroundImage: "http://localhost/iD4Center/wp-content/uploads/2025/09/bg-name-card-stackable-guide-1.png"
    }, {
        title: "2. Máng hướng dẫn phẫu thuật hạ xương",
        points: [
            "Được cố định vào xương hàm thông qua Anchor Pin.",
            "Lòng máng được thiết kế chính xác theo kế hoạch hạ xương, giúp bảo vệ các cấu trúc giải phẫu quan trọng."
        ],
        image: "http://localhost/iD4Center/wp-content/uploads/2025/09/MHDPT-stackable-guide@4x.png",
        videoThumbnail: "http://localhost/iD4Center/wp-content/uploads/2025/09/MHDPT-stackable-guide@4x.png",
        videoSrc: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        backgroundImage: "http://localhost/iD4Center/wp-content/uploads/2025/09/bg-name-card-stackable-guide-1.png",
        mobileBackgroundImage: "http://localhost/iD4Center/wp-content/uploads/2025/09/bg-name-card-stackable-guide-1.png"
    }, {
        title: "3. Máng hướng dẫn phẫu thuật đặt Implant",
        points: [
            "Được kết nối và cố định với máng hạ xương bằng chốt chặn.",
            "Ống hướng dẫn titan được thiết kế chính xác theo kế hoạch đặt Implant."
        ],
        image: "http://localhost/iD4Center/wp-content/uploads/2025/09/MHDPT-stackable-guide@4x.png",
        videoThumbnail: "http://localhost/iD4Center/wp-content/uploads/2025/09/MHDPT-stackable-guide@4x.png",
        videoSrc: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        backgroundImage: "http://localhost/iD4Center/wp-content/uploads/2025/09/bg-name-card-stackable-guide-1.png",
        mobileBackgroundImage: "http://localhost/iD4Center/wp-content/uploads/2025/09/bg-name-card-stackable-guide-1.png"
    }, {
        title: "4. Máng hướng dẫn phẫu thuật Implant phụ trợ",
        points: [
            "Hỗ trợ đặt các Implant phụ trợ (nếu có) chính xác theo kế hoạch.",
            "Giúp tối ưu hóa vị trí đặt Implant để đạt được kết quả phục hình tốt nhất."
        ],
        image: "http://localhost/iD4Center/wp-content/uploads/2025/09/MHDPT-stackable-guide@4x.png",
        videoThumbnail: "http://localhost/iD4Center/wp-content/uploads/2025/09/MHDPT-stackable-guide@4x.png",
        videoSrc: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
        backgroundImage: "http://localhost/iD4Center/wp-content/uploads/2025/09/bg-name-card-stackable-guide-1.png",
        mobileBackgroundImage: "http://localhost/iD4Center/wp-content/uploads/2025/09/bg-name-card-stackable-guide-1.png"
    }];

    const id4_img_stackable_guide_swiperWrapper = document.querySelector('.id4-img-stackable-guide .swiper-wrapper');
    id4_img_stackable_guide_slideData.forEach(data => {
        const id4_img_stackable_guide_slide = document.createElement('div');
        id4_img_stackable_guide_slide.className = 'swiper-slide';

        id4_img_stackable_guide_slide.style.setProperty('--desktop-bg', `url('${data.backgroundImage}')`);
        id4_img_stackable_guide_slide.style.setProperty('--mobile-bg', `url('${data.mobileBackgroundImage}')`);

        id4_img_stackable_guide_slide.innerHTML = `
                    <div class="id4-img-stackable-guide__slide-inner">
                        <div class="slide-left">
                            <div class="text-content">
                                <h3>${data.title}</h3>
                                <ul>
                                    ${data.points.map(point => `<li><span class="check-icon">✔</span>${point}</li>`).join('')}
                                </ul>
                            </div>
                            <div class="image-content" style="background-image: url('${data.image}')">
                                <img src="${data.image}" alt="Hình ảnh minh họa">
                            </div>
                        </div>
                        <div class="slide-right" data-video-src="${data.videoSrc}">
                            <img src="${data.videoThumbnail}" class="video-thumbnail" alt="Video thumbnail">
                            <div class="play-button"></div>
                        </div>
                    </div>
                `;
        id4_img_stackable_guide_swiperWrapper.appendChild(id4_img_stackable_guide_slide);
    });


    id4_img_stackable_guide_init();
});


function id4_img_stackable_guide_init() {
    const id4_img_stackable_guide_container = document.querySelector('.id4-img-stackable-guide');
    if (!id4_img_stackable_guide_container) return;

    const id4_img_stackable_guide_swiper = new Swiper('.id4-img-stackable-guide__swiper', {
        speed: 500,
        loop: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        spaceBetween: 24,
        autoHeight: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        },
        pagination: {
            el: '.id4-img-stackable-guide__pagination',
            clickable: true,
        },
    });

    const id4_img_stackable_guide_controlButton = id4_img_stackable_guide_container.querySelector('.id4-img-stackable-guide__autoplay-control');

    if (id4_img_stackable_guide_controlButton) {
        id4_img_stackable_guide_controlButton.addEventListener('click', () => {
            if (id4_img_stackable_guide_swiper.autoplay.running) {
                id4_img_stackable_guide_swiper.autoplay.stop();
            } else {
                id4_img_stackable_guide_swiper.autoplay.start();
            }
        });

        id4_img_stackable_guide_swiper.on('autoplayStart', () => {
            id4_img_stackable_guide_controlButton.classList.remove('paused');
            id4_img_stackable_guide_controlButton.classList.add('playing');
            id4_img_stackable_guide_container.classList.remove('autoplay-paused');
        });

        id4_img_stackable_guide_swiper.on('autoplayStop', () => {
            id4_img_stackable_guide_controlButton.classList.remove('playing');
            id4_img_stackable_guide_controlButton.classList.add('paused');
            id4_img_stackable_guide_container.classList.add('autoplay-paused');
        });
    }

    // Video Popup Logic
    const id4_img_stackable_guide_popup = id4_img_stackable_guide_container.querySelector('.id4-video-popup');
    const id4_img_stackable_guide_closePopupBtn = id4_img_stackable_guide_popup.querySelector('.id4-video-popup-close');
    const id4_img_stackable_guide_popupVideo = id4_img_stackable_guide_popup.querySelector('video');

    id4_img_stackable_guide_container.addEventListener('click', function (e) {
        const id4_img_stackable_guide_videoContainer = e.target.closest('.slide-right');
        if (id4_img_stackable_guide_videoContainer) {
            const id4_img_stackable_guide_videoSrc = id4_img_stackable_guide_videoContainer.getAttribute('data-video-src');
            if (id4_img_stackable_guide_videoSrc) {
                id4_img_stackable_guide_swiper.autoplay.stop();
                id4_img_stackable_guide_popupVideo.src = id4_img_stackable_guide_videoSrc;
                id4_img_stackable_guide_popup.classList.add('show');
            }
        }
    });

    function id4_img_stackable_guide_closePopup() {
        id4_img_stackable_guide_popup.classList.remove('show');
        id4_img_stackable_guide_popupVideo.pause();
        id4_img_stackable_guide_popupVideo.src = "";
        if (!id4_img_stackable_guide_controlButton.classList.contains('paused')) {
            id4_img_stackable_guide_swiper.autoplay.start();
        }
    }

    id4_img_stackable_guide_closePopupBtn.addEventListener('click', id4_img_stackable_guide_closePopup);
    id4_img_stackable_guide_popup.addEventListener('click', function (e) {
        if (e.target === id4_img_stackable_guide_popup) {
            id4_img_stackable_guide_closePopup();
        }
    });
}