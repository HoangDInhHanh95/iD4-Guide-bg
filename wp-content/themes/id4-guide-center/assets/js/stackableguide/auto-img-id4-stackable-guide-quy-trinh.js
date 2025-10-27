

// 
function initCTPId4StackableGuide() {
  const container = document.querySelector(".CTP-id4-stackable-guide");
  if (!container) return;

  // ===================================================
  // SỬA TRỰC TIẾP SỐ NÀY ĐỂ THAY ĐỔI THỜI GIAN (ms)
  // ===================================================
  const autoplayDelay = 2000; // 2000 = 2 giây

  // Gán giá trị delay cho biến CSS (đổi từ ms sang giây)
  container.style.setProperty(
    "--ctp-autoplay-delay",
    autoplayDelay / 1000 + "s"
  );

  const swiper = new Swiper(".CTP-id4-stackable-guide__swiper", {
    speed: 500,
    loop: true,
    centeredSlides: true,
    slidesPerView: "auto",
    spaceBetween: 24,

    autoplay: {
      delay: autoplayDelay,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    pagination: {
      el: ".CTP-id4-stackable-guide__pagination",
      clickable: true,
    },
  });

  const controlButton = container.querySelector(
    ".CTP-id4-stackable-guide__autoplay-control"
  );

  if (controlButton) {
    controlButton.addEventListener("click", () => {
      if (swiper.autoplay.running) {
        swiper.autoplay.stop();
      } else {
        swiper.autoplay.start();
      }
    });

    swiper.on("autoplayStart", () => {
      controlButton.classList.remove("paused");
      controlButton.classList.add("playing");
      container.classList.remove("autoplay-paused");
    });

    swiper.on("autoplayStop", () => {
      controlButton.classList.remove("playing");
      controlButton.classList.add("paused");
      container.classList.add("autoplay-paused");
    });
  }
}

document.addEventListener("DOMContentLoaded", initCTPId4StackableGuide);
