(function ($) {
  $(document).ready(function () {
    "use strict";

    // ========== ACCORDION ==========
    var allPanels = $('.accordion > dd').hide();
    $('.accordion > dt > a').click(function () {
      $(this).parent().next().slideToggle();
      return false;
    });

    // ========== HAMBURGER ==========
    $('.hamburger').on('click', function () {
      $(".hamburger").toggleClass("active");
      $(".side-widget").toggleClass("active");
      $(".section-wrapper").toggleClass("no-transform");
    });

    // ========== SEARCH ==========
    $('.search-button').on('click', function () {
      $(".search-box").toggleClass("active");
      $(".section-wrapper").toggleClass("no-transform");
    });

    // ========== TABS ==========
    $(".tab-nav li").on('click', function () {
      $(".tab-item").hide();
      $(".tab-nav li").removeClass('active');
      $(this).addClass("active");
      var selected_tab = $(this).find("a").attr("href");
      $(selected_tab).stop().show();
      return false;
    });

    // ========== SUPER FAST PRELOADER ==========
    function handlePreloader() {
      if ($('.loader-wrap').length) {
        $('.loader-wrap').delay(50).fadeOut(100); // total ~0.1s fade
      }
    }

    // Run preloader right after DOM ready
    setTimeout(handlePreloader, 100);

    // Optional manual close (in case of stuck state)
    $(document).on("click", ".preloader-close", function () {
      $('.loader-wrap').fadeOut(100);
    });
  });
  // END DOCUMENT READY


  // ========== DATA BACKGROUND IMAGE ==========
  $('[data-background]').each(function () {
    $(this).css("background-image", "url(" + $(this).data("background") + ")");
  });

  // ========== IMAGE BOX CAROUSEL ==========
  new Swiper('.image-box-carousel', {
    slidesPerView: 1,
    loop: false,
    spaceBetween: 0,
    autoplay: { delay: 6000, disableOnInteraction: false },
    breakpoints: {
      640: { slidesPerView: 1 },
      768: { slidesPerView: 2, spaceBetween: 30 },
      1024: { slidesPerView: 4, spaceBetween: 60 },
    }
  });

  // ========== SLIDER (Hero) ==========
  var sliderimages = new Swiper('.slider-images', {
    spaceBetween: 0,
    direction: 'vertical',
    autoplay: { delay: 9500, disableOnInteraction: false },
    navigation: { nextEl: '.button-next', prevEl: '.button-prev' },
    pagination: { el: '.swiper-fraction', type: 'fraction' },
    touchRatio: 0,
    loop: true,
    loopedSlides: 1,
  });

  // ========== KINETIC TEXTS ==========
  var slidertexts = new Swiper('.kinetic-texts', {
    spaceBetween: 10,
    centeredSlides: true,
    slidesPerView: 1,
    touchRatio: 0,
    loop: true,
    loopedSlides: 1,
    effect: 'fade',
    navigation: { nextEl: '.button-next', prevEl: '.button-prev' },
  });

  // ========== COLLECTION SLIDER (ART) ==========
  var artslidercontent = new Swiper('.art-slider-content', {
    spaceBetween: 30,
    direction: 'vertical',
    slidesPerView: 4,
    loop: true,
    loopedSlides: 4,
    breakpoints: {
      1024: { slidesPerView: 3 },
      768: { slidesPerView: 2 },
      640: { slidesPerView: 1 },
      320: { slidesPerView: 1 },
    }
  });

  var artsliderimages = new Swiper('.art-slider-images', {
    spaceBetween: 0,
    autoplay: { delay: 9500, disableOnInteraction: false },
    loop: true,
    loopedSlides: 4,
    thumbs: { swiper: artslidercontent },
    breakpoints: {
      1024: { loopedSlides: 3 },
      768: { loopedSlides: 2 },
      640: { loopedSlides: 1 },
      320: { loopedSlides: 1 },
    }
  });

  if ($(".art-slider-images")[0]) {
    artsliderimages.controller.control = artslidercontent;
    artslidercontent.controller.control = artsliderimages;
  }

  // ========== LOCOMOTIVE SCROLL + GSAP ==========
  gsap.registerPlugin(ScrollTrigger);
  const locoScroll = new LocomotiveScroll({
    el: document.querySelector(".smooth-scroll"),
    smooth: true,
    class: 'is-inview',
  });
  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
  ScrollTrigger.refresh();

  // ========== ODOMETER ==========
  $(".odometer").each(function () {
    $(this).html($(this).data('count'));
  });

})(jQuery);


// ========== NAVBAR MOBILE DROPDOWN FIX ==========
document.addEventListener("DOMContentLoaded", function () {
  if (window.innerWidth < 992) {
    // Close inner dropdowns when parent closes
    document.querySelectorAll('.navbar .dropdown').forEach(function (dropdown) {
      dropdown.addEventListener('hidden.bs.dropdown', function () {
        this.querySelectorAll('.submenu').forEach(function (submenu) {
          submenu.style.display = 'none';
        });
      });
    });

    // Toggle inner submenu manually
    document.querySelectorAll('.dropdown-menu a').forEach(function (el) {
      el.addEventListener('click', function (e) {
        let nextEl = this.nextElementSibling;
        if (nextEl && nextEl.classList.contains('submenu')) {
          e.preventDefault();
          nextEl.style.display = nextEl.style.display === 'block' ? 'none' : 'block';
        }
      });
    });
  }
});
