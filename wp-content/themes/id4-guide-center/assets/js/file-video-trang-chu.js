///
const videoLink = "https://stories.join-stories.com/asus-hq/ec4c7026-99a2-4813-b330-f2e863f34f76/story.mp4";


const videoData = [{
    thumb: videoLink,
    full: videoLink,
    title: "MHDPT MẤT NHIỀU RĂNG"
}, {
    thumb: videoLink,
    full: videoLink,
    title: "MHDPT MẤT RĂNG ĐƠN LẺ"
}, {
    thumb: videoLink,
    full: videoLink,
    title: "QUY TRÌNH CẤY IMPLANT VỚI MHDPT"
}, {
    thumb: videoLink,
    full: videoLink,
    title: "QUY TRÌNH SẢN XUẤT MHDPT"
}, {
    thumb: videoLink,
    full: videoLink,
    title: "HƯỚNG DẪN SỬ DỤNG"
}, {
    thumb: videoLink,
    full: videoLink,
    title: "CÁC CA LÂM SÀNG"
}, {
    thumb: videoLink,
    full: videoLink,
    title: "ĐÀO TẠO IMPLANT TOÀN HÀM"
}];


const gallery = document.querySelector('.id4-video-video-gallery');
const modal = document.getElementById('video-modal');
const modalContent = document.querySelector('.id4-video-modal-content');
const modalVideo = document.getElementById('modal-video');
const progressContainer = document.querySelector('.id4-video-modal-progress-container');
const galleryContainer = document.querySelector('.id4-video-gallery-container');
let currentVideoIndex = 0;


function createGalleryItems() {
    videoData.forEach((data, index) => {
        const item = document.createElement('li');
        item.className = 'id4-video-gallery-item';
        item.setAttribute('data-index', index);



        const video = document.createElement('video');
        video.src = data.thumb + '#t=0.5';
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "metadata";



        if (index === 0) {
            video.autoplay = true;
        }



        const textOverlay = document.createElement('div');
        textOverlay.className = 'id4-video-item-overlay';
        textOverlay.innerHTML = data.title;



        const playButton = document.createElement('div');
        playButton.className = 'id4-video-play-button-overlay';
        playButton.innerHTML = `<div class="id4-video-play-icon"></div><div class="id4-video-expand-icon"></div>`;



        const mobileTitle = document.createElement('div');
        mobileTitle.className = 'id4-video-mobile-title';
        mobileTitle.innerHTML = data.title;




        item.append(video, playButton, textOverlay, mobileTitle);
        gallery.appendChild(item);



        const progressSegment = document.createElement('div');
        progressSegment.className = 'id4-video-progress-segment';
        progressSegment.innerHTML = `<div class="id4-video-progress-fill"></div>`;
        progressContainer.appendChild(progressSegment);
    });
}


function resizeModalToFitVideo() {
    const videoRatio = modalVideo.videoWidth / modalVideo.videoHeight;
    const screenHeight = window.innerHeight * 0.75;
    const screenWidth = window.innerWidth * 0.95;
    let newWidth = screenWidth;
    let newHeight = newWidth / videoRatio;
    if (newHeight > screenHeight) {
        newHeight = screenHeight;
        newWidth = newHeight * videoRatio;
    }
    modalContent.style.width = `${newWidth}px`;
    modalContent.style.height = `${newHeight}px`;
}


function updateProgressBar() {
    const percent = (modalVideo.currentTime / modalVideo.duration) * 100;
    const progressFills = document.querySelectorAll('.id4-video-progress-fill');
    if (progressFills[currentVideoIndex]) {
        progressFills[currentVideoIndex].style.width = `${percent}%`;
    }
}


const header = document.querySelector('header');
let originalHeaderZIndex = '';



function openModal(index) {
    document.body.appendChild(modal);
    if (header) {
        originalHeaderZIndex = window.getComputedStyle(header).zIndex;
        header.style.zIndex = '0';
    }


    currentVideoIndex = index;
    modalVideo.src = videoData[index].full;
    modal.classList.add('id4-video-show');
    document.body.style.overflow = 'hidden';



    const segments = document.querySelectorAll('.id4-video-progress-segment');
    segments.forEach((seg, i) => {
        seg.classList.toggle('id4-video-active', i === index);
        seg.querySelector('.id4-video-progress-fill').style.width = i < index ? '100%' : '0%';
    });
}


function closeModal() {
    modal.classList.remove('id4-video-show');
    modalVideo.pause();
    modalVideo.src = '';
    document.body.style.overflow = 'auto';
    modalContent.style.width = 'auto';
    modalContent.style.height = 'auto';


    if (header) {
        header.style.zIndex = originalHeaderZIndex;
    }
}


function showNextVideo() {
    currentVideoIndex = (currentVideoIndex + 1) % videoData.length;
    openModal(currentVideoIndex);
}


function showPrevVideo() {
    currentVideoIndex = (currentVideoIndex - 1 + videoData.length) % videoData.length;
    openModal(currentVideoIndex);
}


document.addEventListener('DOMContentLoaded', () => {
    createGalleryItems();



    const items = document.querySelectorAll('.id4-video-gallery-item');
    const firstVideo = items.length > 0 ? items[0].querySelector('video') : null;



    if (window.innerWidth > 768 && firstVideo) {
        items.forEach(item => {
            const video = item.querySelector('video');



            item.addEventListener('mouseenter', () => {
                firstVideo.pause();
                video.play();
            });



            item.addEventListener('mouseleave', () => {
                video.pause();
            });
        });



        galleryContainer.addEventListener('mouseleave', () => {
            firstVideo.play();
        });
    }



    gallery.addEventListener('click', (e) => {
        const item = e.target.closest('.id4-video-gallery-item');
        if (item) {
            const index = parseInt(item.getAttribute('data-index'));
            openModal(index);
        }
    });



    modalVideo.addEventListener('loadedmetadata', resizeModalToFitVideo);
    modalVideo.addEventListener('timeupdate', updateProgressBar);
    modalVideo.addEventListener('ended', showNextVideo);



    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
});