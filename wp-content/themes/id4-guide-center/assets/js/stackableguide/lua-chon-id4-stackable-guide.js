document.addEventListener('DOMContentLoaded', () => {
    const LDC_id4_stacktable_guide_player = document.getElementById('LDC-id4-stacktable-guide-videoPlayer');
    const LDC_id4_stacktable_guide_videoWrapper = LDC_id4_stacktable_guide_player.querySelector('.LDC-id4-stacktable-guide-video-wrapper');
    const LDC_id4_stacktable_guide_video = LDC_id4_stacktable_guide_player.querySelector('.LDC-id4-stacktable-guide-main-video');
    const LDC_id4_stacktable_guide_thumbnail = LDC_id4_stacktable_guide_player.querySelector('.LDC-id4-stacktable-guide-video-thumbnail');
    const LDC_id4_stacktable_guide_playButton = LDC_id4_stacktable_guide_player.querySelector('.LDC-id4-stacktable-guide-play-button');
    const LDC_id4_stacktable_guide_modal = document.getElementById('LDC-id4-stacktable-guide-videoModal');
    const LDC_id4_stacktable_guide_modalVideoWrapper = LDC_id4_stacktable_guide_modal.querySelector('.LDC-id4-stacktable-guide-modal-video-wrapper');
    const LDC_id4_stacktable_guide_closeModalButton = LDC_id4_stacktable_guide_modal.querySelector('.LDC-id4-stacktable-guide-close-modal-button');
    const LDC_id4_stacktable_guide_isMobile = () => window.innerWidth <= 767;

    function LDC_id4_stacktable_guide_initiatePlay() {
        if (LDC_id4_stacktable_guide_isMobile()) {
            LDC_id4_stacktable_guide_modalVideoWrapper.appendChild(LDC_id4_stacktable_guide_video);
            LDC_id4_stacktable_guide_modal.style.display = 'flex';
        }
        LDC_id4_stacktable_guide_video.controls = true;
        LDC_id4_stacktable_guide_video.play();
    }

    function LDC_id4_stacktable_guide_resetPlayerUI() {
        LDC_id4_stacktable_guide_video.controls = false;
        LDC_id4_stacktable_guide_thumbnail.classList.remove('LDC-id4-stacktable-guide-hidden');
        LDC_id4_stacktable_guide_playButton.classList.remove('LDC-id4-stacktable-guide-hidden');
        LDC_id4_stacktable_guide_videoWrapper.style.cursor = 'pointer';
    }

    // SỬA LẠI: Khi video chạy, ẩn thumbnail và nút play đi
    LDC_id4_stacktable_guide_video.addEventListener('play', () => {
        LDC_id4_stacktable_guide_playButton.classList.add('LDC-id4-stacktable-guide-hidden');
        LDC_id4_stacktable_guide_thumbnail.classList.add('LDC-id4-stacktable-guide-hidden');
        LDC_id4_stacktable_guide_videoWrapper.style.cursor = 'default';
    });

    // SỬA LẠI: Khi video dừng, hiện lại thumbnail và nút play
    LDC_id4_stacktable_guide_video.addEventListener('pause', () => {
        if (!LDC_id4_stacktable_guide_video.ended) {
            LDC_id4_stacktable_guide_playButton.classList.remove('LDC-id4-stacktable-guide-hidden');
            LDC_id4_stacktable_guide_thumbnail.classList.remove('LDC-id4-stacktable-guide-hidden');
            LDC_id4_stacktable_guide_videoWrapper.style.cursor = 'pointer';
        }
    });

    LDC_id4_stacktable_guide_video.addEventListener('ended', () => {
        if (!LDC_id4_stacktable_guide_isMobile()) {
            LDC_id4_stacktable_guide_resetPlayerUI();
        }
    });

    function LDC_id4_stacktable_guide_closeModal() {
        LDC_id4_stacktable_guide_modal.style.display = 'none';
        LDC_id4_stacktable_guide_video.pause();
        LDC_id4_stacktable_guide_player.querySelector('.LDC-id4-stacktable-guide-video-wrapper').prepend(LDC_id4_stacktable_guide_video);
        LDC_id4_stacktable_guide_resetPlayerUI();
    }

    LDC_id4_stacktable_guide_closeModalButton.addEventListener('click', LDC_id4_stacktable_guide_closeModal);
    LDC_id4_stacktable_guide_modal.addEventListener('click', (e) => {
        if (e.target === LDC_id4_stacktable_guide_modal) {
            LDC_id4_stacktable_guide_closeModal();
        }
    });

    LDC_id4_stacktable_guide_playButton.addEventListener('click', () => {
        // Nếu video đang dừng thì chạy, ngược lại thì dừng
        if (LDC_id4_stacktable_guide_video.paused) {
            LDC_id4_stacktable_guide_initiatePlay();
        } else {
            LDC_id4_stacktable_guide_video.pause();
        }
    });
    LDC_id4_stacktable_guide_thumbnail.addEventListener('click', LDC_id4_stacktable_guide_initiatePlay);
});