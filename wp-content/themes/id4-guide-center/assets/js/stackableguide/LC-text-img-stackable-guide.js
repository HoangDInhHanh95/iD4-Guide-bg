document.addEventListener("DOMContentLoaded", function () {
    // nơi chưa link và nội dung
    const LC_id4_stackable_guide_image1 =
        "http://localhost/iD4Center/wp-content/uploads/2025/09/MHDPT-1.png";

    const LC_id4_stackable_guide_cardData = [{
        title: "",
        description: "Vị trí hạ mào xương/ Vị trí Implant/ Abutment / Phục hình: Tất cả đều được phân tích lên kế hoạch và thiết kế chính xác.",
        imageUrl: LC_id4_stackable_guide_image1,
    }, {
        title: "🚀 Hiệu năng cao",
        description: "Sử dụng Intersection Observer và các kỹ thuật hiện đại để đảm bảo độ mượt tối đa.",
        imageUrl: LC_id4_stackable_guide_image1,
    }, {
        title: "🎨 Giàu tương tác",
        description: "Phản hồi với thao tác di chuột, click và điều hướng bàn phím một cách thông minh.",
        imageUrl: LC_id4_stackable_guide_image1,
    }, {
        title: "♿ Dễ tiếp cận",
        description: "Hỗ trợ điều hướng bằng bàn phím, giúp mọi người dùng đều có thể trải nghiệm trọn vẹn.",
        imageUrl: LC_id4_stackable_guide_image1,
    }, {
        title: "📱 Đồng nhất",
        description: "Trải nghiệm cuộn dọc-ngang độc đáo được đồng bộ trên mọi thiết bị, từ lớn đến nhỏ.",
        imageUrl: LC_id4_stackable_guide_image1,
    },];

    const LC_id4_stackable_guide_contentContainer = document.querySelector(
        ".LC-id4-stackable-guide-horizontal-content"
    );
    LC_id4_stackable_guide_contentContainer.innerHTML =
        LC_id4_stackable_guide_cardData
            .map(
                (data) => `
                                <div class="LC-id4-stackable-guide-card">
                                    <div class="LC-id4-stackable-guide-card-text">
                                        <h2>${data.title}</h2>
                                        <p>${data.description}</p>
                                    </div>
                                    <div class="LC-id4-stackable-guide-card-image">
                                        <img src="${data.imageUrl}" alt="${data.title}" loading="lazy">
                                    </div>
                                </div>
                            `
            )
            .join("");

    const LC_id4_stackable_guide_cards = Array.from(
        LC_id4_stackable_guide_contentContainer.children
    );
    const LC_id4_stackable_guide_track = document.querySelector(
        ".LC-id4-stackable-guide-horizontal-track"
    );

    const LC_id4_stackable_guide_modalOverlay = document.querySelector(
        ".LC-id4-stackable-guide-modal-overlay"
    );
    const LC_id4_stackable_guide_modalContent = document.querySelector(
        ".LC-id4-stackable-guide-modal-content"
    );
    const LC_id4_stackable_guide_modalClose = document.querySelector(
        ".LC-id4-stackable-guide-modal-close"
    );
    const LC_id4_stackable_guide_mainContainer = document.querySelector(
        ".LC-id4-stackable-guide-container"
    );

    function LC_id4_stackable_guide_openModal(contentHTML) {
        LC_id4_stackable_guide_modalContent.innerHTML = contentHTML;
        LC_id4_stackable_guide_modalOverlay.classList.add(
            "LC-id4-stackable-guide-active"
        );
        LC_id4_stackable_guide_mainContainer.classList.add(
            "LC-id4-stackable-guide-modal-open"
        );
    }

    function LC_id4_stackable_guide_closeModal() {
        LC_id4_stackable_guide_modalOverlay.classList.remove(
            "LC-id4-stackable-guide-active"
        );
        LC_id4_stackable_guide_mainContainer.classList.remove(
            "LC-id4-stackable-guide-modal-open"
        );
    }

    LC_id4_stackable_guide_cards.forEach((card) =>
        card.addEventListener("click", () =>
            LC_id4_stackable_guide_openModal(card.innerHTML)
        )
    );
    LC_id4_stackable_guide_modalClose.addEventListener(
        "click",
        LC_id4_stackable_guide_closeModal
    );
    LC_id4_stackable_guide_modalOverlay.addEventListener("click", (e) => {
        if (e.target === LC_id4_stackable_guide_modalOverlay)
            LC_id4_stackable_guide_closeModal();
    });
    window.addEventListener("keydown", (e) => {
        if (
            e.key === "Escape" &&
            LC_id4_stackable_guide_modalOverlay.classList.contains(
                "LC-id4-stackable-guide-active"
            )
        )
            LC_id4_stackable_guide_closeModal();
    });

    const LC_id4_stackable_guide_paginationContainer =
        document.querySelector(".LC-id4-stackable-guide-pagination-dots");
    let LC_id4_stackable_guide_dots = [];

    if (LC_id4_stackable_guide_paginationContainer) {
        LC_id4_stackable_guide_cards.forEach((card, index) => {
            const dot = document.createElement("div");
            dot.classList.add("LC-id4-stackable-guide-dot");
            dot.addEventListener("click", () => {
                const scrollableDistance =
                    LC_id4_stackable_guide_track.offsetHeight - window.innerHeight;
                const progressPerCard =
                    1 / (LC_id4_stackable_guide_cards.length - 1);
                const targetScrollTop =
                    LC_id4_stackable_guide_track.offsetTop +
                    scrollableDistance * progressPerCard * index;
                window.scrollTo({
                    top: targetScrollTop,
                    behavior: "smooth",
                });
            });
            LC_id4_stackable_guide_paginationContainer.appendChild(dot);
        });
        LC_id4_stackable_guide_dots = Array.from(
            LC_id4_stackable_guide_paginationContainer.children
        );
    }

    let LC_id4_stackable_guide_currentX = 0,
        LC_id4_stackable_guide_targetX = 0,
        LC_id4_stackable_guide_easingFactor = 0.08,
        LC_id4_stackable_guide_isTrackInView = false;

    function LC_id4_stackable_guide_lerp(start, end, t) {
        return start * (1 - t) + end * t;
    }

    function LC_id4_stackable_guide_updateActiveDot(progress) {
        if (LC_id4_stackable_guide_dots.length > 0) {
            const activeIndex = Math.min(
                LC_id4_stackable_guide_dots.length - 1,
                Math.round(progress * (LC_id4_stackable_guide_cards.length - 1))
            );
            LC_id4_stackable_guide_dots.forEach((dot, index) =>
                dot.classList.toggle(
                    "LC-id4-stackable-guide-active",
                    index === activeIndex
                )
            );
        }
    }

    function LC_id4_stackable_guide_updatePositions() {
        const trackRect =
            LC_id4_stackable_guide_track.getBoundingClientRect();
        if (trackRect.top <= 0 && trackRect.bottom >= window.innerHeight) {
            const scrollInTrack = -trackRect.top;
            const scrollableDistance = trackRect.height - window.innerHeight;
            const scrollProgress = Math.max(
                0,
                Math.min(1, scrollInTrack / scrollableDistance)
            );

            const firstCard = LC_id4_stackable_guide_cards[0],
                lastCard =
                    LC_id4_stackable_guide_cards[
                    LC_id4_stackable_guide_cards.length - 1
                    ];
            const contentScrollWidth =
                lastCard.offsetLeft - firstCard.offsetLeft;

            LC_id4_stackable_guide_targetX = -contentScrollWidth * scrollProgress;
            LC_id4_stackable_guide_updateActiveDot(scrollProgress);

            const activeIndex = Math.round(
                scrollProgress * (LC_id4_stackable_guide_cards.length - 1)
            );
            LC_id4_stackable_guide_cards.forEach((card, index) => {
                card.classList.toggle(
                    "LC-id4-stackable-guide-active",
                    index === activeIndex
                );
            });
        } else {
            LC_id4_stackable_guide_cards.forEach((card) =>
                card.classList.remove("LC-id4-stackable-guide-active")
            );
        }
        LC_id4_stackable_guide_currentX = LC_id4_stackable_guide_lerp(
            LC_id4_stackable_guide_currentX,
            LC_id4_stackable_guide_targetX,
            LC_id4_stackable_guide_easingFactor
        );
        LC_id4_stackable_guide_contentContainer.style.transform = `translateX(${LC_id4_stackable_guide_currentX}px)`;
    }

    function LC_id4_stackable_guide_applyParallax() {
        const windowCenterX = window.innerWidth / 2;
        LC_id4_stackable_guide_cards.forEach((card) => {
            const rect = card.getBoundingClientRect();
            const cardCenterX = rect.left + rect.width / 2;
            const distance = (cardCenterX - windowCenterX) / windowCenterX;
            const parallaxOffset = -distance * 30;
            const img = card.querySelector(
                ".LC-id4-stackable-guide-card-image img"
            );
            if (img) {
                img.style.transform = `translateX(${parallaxOffset}px)`;
            }
        });
    }

    function LC_id4_stackable_guide_animationLoop() {
        if (LC_id4_stackable_guide_isTrackInView) {
            LC_id4_stackable_guide_updatePositions();
            LC_id4_stackable_guide_applyParallax();
        }
        requestAnimationFrame(LC_id4_stackable_guide_animationLoop);
    }

    const LC_id4_stackable_guide_trackObserver = new IntersectionObserver(
        (entries) =>
            (LC_id4_stackable_guide_isTrackInView = entries[0].isIntersecting)
    );
    LC_id4_stackable_guide_trackObserver.observe(
        LC_id4_stackable_guide_track
    );
    LC_id4_stackable_guide_animationLoop();

    window.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            if (
                LC_id4_stackable_guide_modalOverlay.classList.contains(
                    "LC-id4-stackable-guide-active"
                )
            )
                return;
            const trackRect =
                LC_id4_stackable_guide_track.getBoundingClientRect();
            if (trackRect.top > 0 || trackRect.bottom < window.innerHeight)
                return;
            e.preventDefault();
            const scrollableDistance =
                LC_id4_stackable_guide_track.offsetHeight - window.innerHeight;
            const progressPerCard =
                1 / (LC_id4_stackable_guide_cards.length - 1);
            const currentProgress = -trackRect.top / scrollableDistance;
            const currentIndex = Math.round(currentProgress / progressPerCard);
            let targetIndex = currentIndex;
            if (e.key === "ArrowRight")
                targetIndex = Math.min(
                    LC_id4_stackable_guide_cards.length - 1,
                    currentIndex + 1
                );
            else if (e.key === "ArrowLeft")
                targetIndex = Math.max(0, currentIndex - 1);
            if (targetIndex !== currentIndex) {
                const targetScrollTop =
                    LC_id4_stackable_guide_track.offsetTop +
                    scrollableDistance * progressPerCard * targetIndex;
                window.scrollTo({
                    top: targetScrollTop,
                    behavior: "smooth",
                });
            }
        }
    });
});