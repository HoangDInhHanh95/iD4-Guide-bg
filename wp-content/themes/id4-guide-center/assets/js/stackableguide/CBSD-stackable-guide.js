// 

document.addEventListener('DOMContentLoaded', function() {
    const CBSD_id4_stackable_guide_videoPlayer = document.getElementById('CBSD-id4-stackable-guide__background-video');

    // --- THAY ĐỔI LINK VIDEO TẠI ĐÂY ---
    const CBSD_id4_stackable_guide_desktopVideoURL = 'http://localhost/iD4Center/wp-content/uploads/2025/10/quy-trinh-MHDPT-iD4.mp4';
    const CBSD_id4_stackable_guide_mobileVideoURL = 'http://localhost/iD4Center/wp-content/uploads/2025/10/quy-trinh-MHDPT-iD4.mp4'; // Link video cho mobile (dạng dọc)

    function CBSD_id4_stackable_guide_switchVideoSource() {
        const CBSD_id4_stackable_guide_currentSrc = CBSD_id4_stackable_guide_videoPlayer.currentSrc;
        const CBSD_id4_stackable_guide_screenWidth = window.innerWidth;

        if (CBSD_id4_stackable_guide_screenWidth <= 768) {
            // Chuyển sang giao diện Mobile
            if (CBSD_id4_stackable_guide_currentSrc !== CBSD_id4_stackable_guide_mobileVideoURL && CBSD_id4_stackable_guide_videoPlayer.src !== CBSD_id4_stackable_guide_mobileVideoURL) {
                CBSD_id4_stackable_guide_videoPlayer.src = CBSD_id4_stackable_guide_mobileVideoURL;
                CBSD_id4_stackable_guide_videoPlayer.load(); // Tải video mới
                CBSD_id4_stackable_guide_videoPlayer.play();
            }
        } else {
            // Chuyển sang giao diện Desktop/Tablet
            if (CBSD_id4_stackable_guide_currentSrc !== CBSD_id4_stackable_guide_desktopVideoURL && CBSD_id4_stackable_guide_videoPlayer.src !== CBSD_id4_stackable_guide_desktopVideoURL) {
                CBSD_id4_stackable_guide_videoPlayer.src = CBSD_id4_stackable_guide_desktopVideoURL;
                CBSD_id4_stackable_guide_videoPlayer.load(); // Tải video mới
                CBSD_id4_stackable_guide_videoPlayer.play();
            }
        }
    }

    // Gọi hàm khi tải trang lần đầu
    CBSD_id4_stackable_guide_switchVideoSource();

    // Gọi hàm mỗi khi thay đổi kích thước cửa sổ
    window.addEventListener('resize', CBSD_id4_stackable_guide_switchVideoSource);
});