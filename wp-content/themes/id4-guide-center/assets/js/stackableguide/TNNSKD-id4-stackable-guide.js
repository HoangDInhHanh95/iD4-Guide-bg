document.addEventListener("DOMContentLoaded", () => {
    const TNNSKD_d4_stackable_guide_player = document.getElementById(
        "TNNSKD-id4-stacktable-guide-videoPlayer"
    );
    const TNNSKD_d4_stackable_guide_videoWrapper =
        TNNSKD_d4_stackable_guide_player.querySelector(
            ".TNNSKD-id4-stackable-guide-video-wrapper"
        );
    const TNNSKD_d4_stackable_guide_video =
        TNNSKD_d4_stackable_guide_player.querySelector(
            ".TNNSKD-id4-stackable-guide-main-video"
        );
    const TNNSKD_d4_stackable_guide_thumbnail =
        TNNSKD_d4_stackable_guide_player.querySelector(
            ".TNNSKD-id4-stackable-guide-video-thumbnail"
        );
    const TNNSKD_d4_stackable_guide_playButton =
        TNNSKD_d4_stackable_guide_player.querySelector(
            ".TNNSKD-id4-stackable-guide-play-button"
        );
    const TNNSKD_d4_stackable_guide_modal = document.getElementById(
        "TNNSKD-id4-stacktable-guide-videoModal"
    );
    const TNNSKD_d4_stackable_guide_modalVideoWrapper =
        TNNSKD_d4_stackable_guide_modal.querySelector(
            ".TNNSKD-id4-stackable-guide-modal-video-wrapper"
        );
    const TNNSKD_d4_stackable_guide_closeModalButton =
        TNNSKD_d4_stackable_guide_modal.querySelector(
            ".TNNSKD-id4-stackable-guide-close-modal-button"
        );
    const TNNSKD_d4_stackable_guide_isMobile = () =>
        window.innerWidth <= 767;

    function TNNSKD_d4_stackable_guide_initiatePlay() {
        if (TNNSKD_d4_stackable_guide_isMobile()) {
            TNNSKD_d4_stackable_guide_modalVideoWrapper.appendChild(
                TNNSKD_d4_stackable_guide_video
            );
            TNNSKD_d4_stackable_guide_modal.style.display = "flex";
        }
        TNNSKD_d4_stackable_guide_video.controls = true;
        TNNSKD_d4_stackable_guide_video.play();
    }

    function TNNSKD_d4_stackable_guide_resetPlayerUI() {
        TNNSKD_d4_stackable_guide_video.controls = false;
        TNNSKD_d4_stackable_guide_thumbnail.classList.remove(
            "TNNSKD-id4-stackable-guide-hidden"
        );
        TNNSKD_d4_stackable_guide_playButton.classList.remove(
            "TNNSKD-id4-stackable-guide-hidden"
        );
        TNNSKD_d4_stackable_guide_videoWrapper.style.cursor = "pointer";
    } // SỬA LẠI: Khi video chạy, ẩn thumbnail và nút play đi

    TNNSKD_d4_stackable_guide_video.addEventListener("play", () => {
        TNNSKD_d4_stackable_guide_playButton.classList.add(
            "TNNSKD-id4-stackable-guide-hidden"
        );
        TNNSKD_d4_stackable_guide_thumbnail.classList.add(
            "TNNSKD-id4-stackable-guide-hidden"
        );
        TNNSKD_d4_stackable_guide_videoWrapper.style.cursor = "default";
    }); // SỬA LẠI: Khi video dừng, hiện lại thumbnail và nút play

    TNNSKD_d4_stackable_guide_video.addEventListener("pause", () => {
        if (!TNNSKD_d4_stackable_guide_video.ended) {
            TNNSKD_d4_stackable_guide_playButton.classList.remove(
                "TNNSKD-id4-stackable-guide-hidden"
            );
            TNNSKD_d4_stackable_guide_thumbnail.classList.remove(
                "TNNSKD-id4-stackable-guide-hidden"
            );
            TNNSKD_d4_stackable_guide_videoWrapper.style.cursor = "pointer";
        }
    });

    TNNSKD_d4_stackable_guide_video.addEventListener("ended", () => {
        if (!TNNSKD_d4_stackable_guide_isMobile()) {
            TNNSKD_d4_stackable_guide_resetPlayerUI();
        }
    });

    function TNNSKD_d4_stackable_guide_closeModal() {
        TNNSKD_d4_stackable_guide_modal.style.display = "none";
        TNNSKD_d4_stackable_guide_video.pause();
        TNNSKD_d4_stackable_guide_player.querySelector(
            ".TNNSKD-id4-stackable-guide-video-wrapper"
        ).prepend(TNNSKD_d4_stackable_guide_video);
        TNNSKD_d4_stackable_guide_resetPlayerUI();
    }

    TNNSKD_d4_stackable_guide_closeModalButton.addEventListener(
        "click",
        TNNSKD_d4_stackable_guide_closeModal
    );
    TNNSKD_d4_stackable_guide_modal.addEventListener("click", (e) => {
        if (e.target === TNNSKD_d4_stackable_guide_modal) {
            TNNSKD_d4_stackable_guide_closeModal();
        }
    });

    TNNSKD_d4_stackable_guide_playButton.addEventListener("click", () => {
        // Nếu video đang dừng thì chạy, ngược lại thì dừng
        if (TNNSKD_d4_stackable_guide_video.paused) {
            TNNSKD_d4_stackable_guide_initiatePlay();
        } else {
            TNNSKD_d4_stackable_guide_video.pause();
        }
    });
    TNNSKD_d4_stackable_guide_thumbnail.addEventListener(
        "click",
        TNNSKD_d4_stackable_guide_initiatePlay
    );
});