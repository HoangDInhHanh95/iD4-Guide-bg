<?php
// ===== CSS: gộp vào 1 hook =====
add_action('wp_enqueue_scripts', function () {

    // 1) Load tokens.css (toàn cục hoặc chỉ cho trang chủ)
    wp_enqueue_style(
        'id4-tokens',
        get_stylesheet_directory_uri() . '/assets/css/tokens.css',
        [],
        filemtime(get_stylesheet_directory() . '/assets/css/tokens.css')
    );

    // icon link
    // Font Awesome từ CDN (6.4.0)
    wp_enqueue_style(
        'font-awesome-cdn',
        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
        [],
        '6.4.0'
    );

    // 2) Trang heading logo
    wp_enqueue_style(
        'id4-heading-logo',
        get_stylesheet_directory_uri() . '/assets/css/heading-logo.css',
        ['id4-tokens'],
        filemtime(get_stylesheet_directory() . '/assets/css/heading-logo.css')
    );

    // khoa học all on x id4 khoa-hoc-all-on-x
    wp_enqueue_style(
        'id4 khoa-hoc-all-on-xid4',
        get_stylesheet_directory_uri() . '/assets/css/khoa-hoc-all-on-x.css',
        ['id4-tokens'],
        filemtime(get_stylesheet_directory() . '/assets/css/khoa-hoc-all-on-x.css')
    );


    // https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css 
    // CND
    wp_enqueue_style(
        'swiper-bundle-min-css',
        'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css',
        [],
        '6.4.0'
    );

    // css footer
    wp_enqueue_style(
        'id4-guide-footer',
        get_stylesheet_directory_uri() . '/assets/css/id4-guide-footer.css',
        ['id4-tokens'], // hoặc thêm 'flatsome-style' nếu cần ghi đè theme
        filemtime(get_stylesheet_directory() . '/assets/css/id4-guide-footer.css')
    );

    // thư viện chạy slide Thêm file Swiper JS
    wp_enqueue_script(
        'my-swiper-js', // Tên định danh (handle) cho file JS
        get_stylesheet_directory_uri() . '/assets/js/swiper-bundle.min.js', // Đường dẫn tới file JS
        array(), // Mảng các file JS phụ thuộc (ví dụ: array('jquery'))
        '11.0', // Phiên bản
        true // true = Tải file JS ở cuối trang (footer) để tối ưu tốc độ
    );

    // 1) Trang chủ
    if (is_front_page()) {
        wp_enqueue_style(

            'id4-home-css',
            get_stylesheet_directory_uri() . '/assets/css/trang-chu.css',
            ['id4-tokens'],
            filemtime(get_stylesheet_directory() . '/assets/css/trang-chu.css')
        );

        // Trang chủ css
        wp_enqueue_style(
            'id4-trang-chu',
            get_stylesheet_directory_uri() . '/assets/css/trang-chu.css',
            ['id4-tokens'],
            filemtime(get_stylesheet_directory() . '/assets/css/trang-chu.css')
        );

        // file chữa thuộc tính css của 7 video component_Product_Image_Gallery.css
        wp_enqueue_style(
            'id4-component-video-css',
            get_stylesheet_directory_uri() . '/assets/css/component-video.css',
            ['id4-tokens'],
            filemtime(get_stylesheet_directory() . '/assets/css/component-video.css')
        );

        // css cho phần product =>  Product-Image-Gallery
        wp_enqueue_style(
            'id4-component-Image-Gallery',
            get_stylesheet_directory_uri() . '/assets/css/component_Product_Image_Gallery.css',
            ['id4-tokens'],
            filemtime(get_stylesheet_directory() . '/assets/css/component_Product_Image_Gallery.css')
        );

        // Font Awesome từ CDN
        wp_enqueue_style(
            'font-awesome-cdn',
            'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.0/css/all.min.css',
            array(),
            '6.2.0'
        );

        // 1. Tải file CSS của Swiper
        wp_enqueue_style(
            'my-swiper-css', // Tên định danh (handle) cho file CSS
            get_stylesheet_directory_uri() . '/assets/css/swiper-bundle.min.css', // Đường dẫn tới file CSS
            array(), // Mảng các file CSS phụ thuộc
            '11.0' // Phiên bản
        );


        // gọi xong file my-swiper-css mới gọi file autoplay-carousel-css
        wp_enqueue_style(
            'autoplay-carousel-css',
            get_stylesheet_directory_uri() . '/assets/css/autoplay-image-carousel.css',
            array('my-swiper-css'), // ✅ THAY ĐỔI Ở ĐÂY
            filemtime(get_stylesheet_directory() . '/assets/css/autoplay-image-carousel.css')
        );

        // Horizontal Scroll Effect => thanh cuộn trượt
        wp_enqueue_style(
            'id4-component-horizontal-scroll-section',
            get_stylesheet_directory_uri() . '/assets/css/component-horizontal-scroll-section.css',
            ['id4-tokens'],
            filemtime(get_stylesheet_directory() . '/assets/css/component-horizontal-scroll-section.css')
        );

        // css id4 guide
        wp_enqueue_style(
            'id4-component-horizontal-scroll-id4-guide',
            get_stylesheet_directory_uri() . '/assets/css/component-horizontal-scroll-id4-guide.css',
            ['id4-tokens'], // phụ thuộc (nếu có tokens.css load trước)
            filemtime(get_stylesheet_directory() . '/assets/css/component-horizontal-scroll-id4-guide.css')
        );

        wp_enqueue_style(
            'id4-bs-guide-css',
            get_stylesheet_directory_uri() . '/assets/css/bs-id4-guide.css',
            ['id4-tokens'], // phụ thuộc nếu cần (vd: tokens.css phải load trước)
            filemtime(get_stylesheet_directory() . '/assets/css/bs-id4-guide.css')
        );

        // bs nói gì về id4 guide
        wp_enqueue_style(
            'id4-bs-noi-gi-ve-id4-guide',
            get_stylesheet_directory_uri() . '/assets/css/bs-noi-gi-ve-id4-guide.css',
            ['id4-tokens'],
            filemtime(get_stylesheet_directory() . '/assets/css/bs-noi-gi-ve-id4-guide.css')
        );

        // phần id4 guide
        // GSAP & ScrollTrigger từ CDN
        wp_enqueue_script(
            'gsap',
            'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js',
            [],
            '3.12.5',
            true // in_footer
        );

        wp_enqueue_script(
            'gsap-scrolltrigger',
            'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js',
            ['gsap'],
            '3.12.5',
            true
        );

        // bs của id4 guide
        $bs_id4_guide_js = get_stylesheet_directory() . '/assets/js/bs-id4-guide.js';
        if (file_exists($bs_id4_guide_js)) {
            wp_enqueue_script(
                'id4-bs-guide-js',
                get_stylesheet_directory_uri() . '/assets/js/bs-id4-guide.js',
                ['jquery'], // có thể thêm ['jquery','gsap','swiper-cdn'] nếu cần
                filemtime($bs_id4_guide_js),
                true // load ở footer
            );
        }


        $scroll_id4_guide = get_stylesheet_directory() . '/assets/js/component-horizontal-scroll-id4-guide.js';
        if (file_exists($scroll_id4_guide)) {
            wp_enqueue_script(
                'id4-component-horizontal-scroll-id4-guide',
                get_stylesheet_directory_uri() . '/assets/js/component-horizontal-scroll-id4-guide.js',
                ['jquery'], // hoặc ['jquery','gsap','gsap-scrolltrigger'] nếu cần
                filemtime($scroll_id4_guide),
                true
            );
        }

        // js cho trang chủ
        // JS riêng cho trang chủ video
        wp_enqueue_script(
            'id4-home-video',
            get_stylesheet_directory_uri() . '/assets/js/file-video-trang-chu.js',
            ['jquery'], // phụ thuộc jQuery (nếu cần)
            filemtime(get_stylesheet_directory() . '/assets/js/file-video-trang-chu.js'),
            true // true = load trước thẻ </body>
        );

        // ✅ JS cho Product Image Gallery (đúng đường dẫn trong /assets/js/)
        $gallery_js = get_stylesheet_directory() . '/assets/js/Product-Image-Gallery.js';
        if (file_exists($gallery_js)) {
            wp_enqueue_script(
                'id4-Product-Image-Gallery',
                get_stylesheet_directory_uri() . '/assets/js/Product-Image-Gallery.js',
                ['jquery'],
                filemtime($gallery_js),
                true
            );
        }

        // thanh cuộn khi lướt card
        $horizotal_scroll_section = get_stylesheet_directory() . '/assets/js/horizontal-scroll-section.js';
        if (file_exists($horizotal_scroll_section)) {
            wp_enqueue_script(
                'id4-horizontal-scroll-section',
                get_stylesheet_directory_uri() . '/assets/js/horizontal-scroll-section.js',
                ['jquery'],
                filemtime($horizotal_scroll_section),
                true
            );
        }

        // Thêm file Swiper JS 
        wp_enqueue_script(
            'autoplay-carousel-js',
            get_stylesheet_directory_uri() . '/assets/js/autoplay-image-carousel.js',
            array('jquery', 'my-swiper-js'), // Phụ thuộc vào jQuery và Swiper JS
            filemtime(get_stylesheet_directory() . '/assets/js/autoplay-image-carousel.js'),
            true
        );

        // js bs nói gì id4-guide
        $bs_noi_gi_js = get_stylesheet_directory() . '/assets/js/bs-noi-gi-ve-id4-guide.js';
        if (file_exists($bs_noi_gi_js)) {
            wp_enqueue_script(
                'id4-bs-noi-gi-ve-id4-guide',
                get_stylesheet_directory_uri() . '/assets/js/bs-noi-gi-ve-id4-guide.js',
                ['jquery'], // thêm 'gsap','swiper-cdn' nếu script có dùng
                filemtime($bs_noi_gi_js),
                true
            );
        }
    }

    // CSS: ID4STACKABLEGUIDE / id4-stackable-guide.css
    // ===== CSS: chỉ tải cho trang có slug "id-4-stackable-guide" =====
    $slug              = 'id-4-stackable-guide'; // slug theo ảnh bạn gửi
    
    $stackable_css_abs = get_stylesheet_directory() . '/assets/css/ID4STACKABLEGUIDE/id4-stackable-guide.css';

    // Không phụ thuộc domain; chỉ dựa vào slug/page hiện tại
    if (file_exists($stackable_css_abs) && is_page($slug)) {
        // css trang chủ 
        wp_enqueue_style(
            'id4-stackable-guide-css',
            get_stylesheet_directory_uri() . '/assets/css/ID4STACKABLEGUIDE/id4-stackable-guide.css',
            array('id4-tokens'),                      // nếu CSS này cần biến trong tokens.css
            filemtime($stackable_css_abs)             // cache-busting khi bạn sửa file
        );

        // video cac bước sử dụng stackable guide
        wp_enqueue_style(
            'BSD-stackable-guide-css',
            get_stylesheet_directory_uri() . '/assets/css/ID4STACKABLEGUIDE/CBSD-stackable-guide.css',
            array('id4-tokens'),                      // nếu CSS này cần biến trong tokens.css
            filemtime($stackable_css_abs)             // cache-busting khi bạn sửa file
        );

        // 1. Tải file CSS của Swiper
        wp_enqueue_style(
            'my-swiper-css', // Tên định danh (handle) cho file CSS
            get_stylesheet_directory_uri() . '/assets/css/swiper-bundle.min.css', // Đường dẫn tới file CSS
            array(), // Mảng các file CSS phụ thuộc
            '11.0' // Phiên bản
        );

        // auto-img-id4-stackable-guide-quy-trinh 
        // quy trình MHDPT d4-stackable-guide
        // video cac bước sử dụng stackable guide

        wp_enqueue_style(
            'auto-img-id4-stackable-guide-quy-trinh-css',
            get_stylesheet_directory_uri() . '/assets/css/ID4STACKABLEGUIDE/auto-img-id4-stackable-guide-quy-trinh.css',
            array('id4-tokens'),                      // nếu CSS này cần biến trong tokens.css
            filemtime($stackable_css_abs)             // cache-busting khi bạn sửa file
        );

        // ca lâm sàng
        wp_enqueue_style(
            'QT-ca-lam-sang-css',
            get_stylesheet_directory_uri() . '/assets/css/ID4STACKABLEGUIDE/QT-ca-lam-sang.css',
            array('id4-tokens'),                      // nếu CSS này cần biến trong tokens.css
            filemtime($stackable_css_abs)             // cache-busting khi bạn sửa file
        );

        // CÁC THÀNH PHẦN ID-4 STACKABLE GUIDE video
        wp_enqueue_style(
            'slide-img-vd-stackable-guide-css',
            get_stylesheet_directory_uri() . '/assets/css/ID4STACKABLEGUIDE/slide-img-vd-stackable-guide.css',
            array('id4-tokens'),                      // nếu CSS này cần biến trong tokens.css
            filemtime($stackable_css_abs)             // cache-busting khi bạn sửa file
        );


        // NHỮNG LÝ DO NÊN LỰA CHỌN ID-4 STACKABLE GUIDE
        wp_enqueue_style(
            'lua-chon-id4-stackable-guide-css',
            get_stylesheet_directory_uri() . '/assets/css/ID4STACKABLEGUIDE/lua-chon-id4-stackable-guide.css',
            array('id4-tokens'),                      // nếu CSS này cần biến trong tokens.css
            filemtime($stackable_css_abs)             // cache-busting khi bạn sửa file
        );

        // LC-text-img-stackable-guide
        wp_enqueue_style(
            'LC-text-img-stackable-guide-css',
            get_stylesheet_directory_uri() . '/assets/css/ID4STACKABLEGUIDE/LC-text-img-stackable-guide.css',
            array('id4-tokens'),                      // nếu CSS này cần biến trong tokens.css
            filemtime($stackable_css_abs)             // cache-busting khi bạn sửa file
        );

        // TNNSKD-id4-stackable-guide
        wp_enqueue_style(
            'TNNSKD-id4-stackable-guide-css',
            get_stylesheet_directory_uri() . '/assets/css/ID4STACKABLEGUIDE/TNNSKD-id4-stackable-guide.css',
            array('id4-tokens'),                      // nếu CSS này cần biến trong tokens.css
            filemtime($stackable_css_abs)             // cache-busting khi bạn sửa file
        );
    }



    
    // Trang id4 guide
     // CSS: ID4 GUIDE / id-4-guide => dành cho trang chủ
    // ===== CSS: chỉ tải cho trang có slug "id-4-guide" =====
    $slug_id4_guide              = 'id-4-guide'; // slug theo ảnh bạn gửi
    $stackable_css_id4_guide = get_stylesheet_directory() . '/assets/css/ID4GUIDE/home-page-guide.css';
    // Không phụ thuộc domain; chỉ dựa vào slug/page hiện tại
    if (file_exists($stackable_css_id4_guide) && is_page($slug_id4_guide)) {

        // stackable_css_id4_guide
        wp_enqueue_style(
            'id4-home-page-guide-css',
            get_stylesheet_directory_uri() . '/assets/css/ID4GUIDE/home-page-guide.css',
            array('id4-tokens'),                      // nếu CSS này cần biến trong tokens.css
            filemtime($stackable_css_id4_guide)             // cache-busting khi bạn sửa file
        );  
    }

    // cơ sở vật chất trang id4 guide
     $id4_guide_CSVC = get_stylesheet_directory() . '/assets/css/ID4GUIDE/id4-guide-co-so-vat-chat.css';
    // Không phụ thuộc domain; chỉ dựa vào slug/page hiện tại
    if (file_exists($stackable_css_id4_guide) && is_page($slug_id4_guide)) {

        // stackable_css_id4_guide
        wp_enqueue_style(
            'id4-id4-guide-co-so-vat-chat-css',
            get_stylesheet_directory_uri() . '/assets/css/ID4GUIDE/id4-guide-co-so-vat-chat.css',
            array('id4-tokens'),                      // nếu CSS này cần biến trong tokens.css
            filemtime($id4_guide_CSVC)             // cache-busting khi bạn sửa file
        );  
    }



    // // video cac bước sử dụng stackable guide
    $abs = get_stylesheet_directory() . '/assets/js/stackableguide/CBSD-stackable-guide.js';
    if (file_exists($abs)) {
        wp_enqueue_script(
            'CBSD-stackable-guide-js',
            get_stylesheet_directory_uri() . '/assets/js/stackableguide/CBSD-stackable-guide.js',
            ['jquery'],
            filemtime($abs),
            true
        );
    }

    // // slide image quy trinh stackable guide
    // Swiper JS từ CDN

    $QT_stackable_guide = get_stylesheet_directory() . '/assets/js/stackableguide/auto-img-id4-stackable-guide-quy-trinh.js';
    if (file_exists($QT_stackable_guide)) {
        wp_enqueue_script(
            'auto-img-id4-stackable-guide-quy-trinh-js',
            get_stylesheet_directory_uri() . '/assets/js/stackableguide/auto-img-id4-stackable-guide-quy-trinh.js',
            ['jquery'],
            filemtime($QT_stackable_guide),
            true
        );
    }

    // // ca lâm sàng
    $ca_lam_sang = get_stylesheet_directory() . '/assets/js/stackableguide/QT-ca-lam-sang.js';
    if (file_exists($ca_lam_sang) && is_page($slug)) {
        wp_enqueue_script(
            'QT-ca-lam-sang-js',
            get_stylesheet_directory_uri() . '/assets/js/stackableguide/QT-ca-lam-sang.js',
            ['jquery'],
            filemtime($ca_lam_sang),
            true
        );
    }

    // slide-img-vd-stackable-guide lua-chon-id4-stackable-guide
    $slide_img_vd_stackable_guide = get_stylesheet_directory() . '/assets/js/stackableguide/slide-img-vd-stackable-guide.js';
    if (file_exists($slide_img_vd_stackable_guide) && is_page($slug)) {
        wp_enqueue_script(
            'slide-img-vd-stackable-guide-js',
            get_stylesheet_directory_uri() . '/assets/js/stackableguide/slide-img-vd-stackable-guide.js',
            ['jquery'],
            filemtime($slide_img_vd_stackable_guide),
            true
        );
    }


    //lua-chon-id4-stackable-guide LC-text-img-stackable-guide
    $lua_chon_id4_stackable_guide = get_stylesheet_directory() . '/assets/js/stackableguide/lua-chon-id4-stackable-guide.js';
    if (file_exists($slide_img_vd_stackable_guide) && is_page($slug)) {
        wp_enqueue_script(
            'lua-chon-id4-stackable-guide-js',
            get_stylesheet_directory_uri() . '/assets/js/stackableguide/lua-chon-id4-stackable-guide.js',
            ['jquery'],
            filemtime($lua_chon_id4_stackable_guide),
            true
        );
    }


    //LC-text-img-stackable-guide
    $LC_id4_stackable_guide = get_stylesheet_directory() . '/assets/js/stackableguide/LC-text-img-stackable-guide.js';
    if (file_exists($LC_id4_stackable_guide) && is_page($slug)) {
        wp_enqueue_script(
            'LC-text-img-stackable-guidee-js',
            get_stylesheet_directory_uri() . '/assets/js/stackableguide/LC-text-img-stackable-guide.js',
            ['jquery'],
            filemtime($LC_id4_stackable_guide),
            true
        );
    }

    // TNNSKD_id4_stackable_guide
    $TNNSKD_id4_stackable_guide = get_stylesheet_directory() . '/assets/js/stackableguide/TNNSKD-id4-stackable-guide.js';
    if (file_exists($TNNSKD_id4_stackable_guide) && is_page($slug)) {
        wp_enqueue_script(
            'TNNSKD-id4-stackable-guide-js',
            get_stylesheet_directory_uri() . '/assets/js/stackableguide/TNNSKD-id4-stackable-guide.js',
            ['jquery'],
            filemtime($TNNSKD_id4_stackable_guide),
            true
        );
    }
}, 20);


// thêm font cho wordpress
function my_custom_mime_types( $mimes ) {
    // Thêm .woff
    $mimes['woff'] = 'font/woff';
    // Thêm .woff2
    $mimes['woff2'] = 'font/woff2';
    // (Bạn có thể thêm cả ttf nếu muốn)
    // $mimes['ttf'] = 'font/ttf';

    return $mimes;
}
add_filter( 'upload_mimes', 'my_custom_mime_types' );