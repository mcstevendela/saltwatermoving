const headermenu = document.getElementById('headermenu');

window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
        headermenu.classList.add('bg-dark');
    } else {
        headermenu.classList.remove('bg-dark');
    }
});

AOS.init();
(function ($) {
  $(document).ready(function () {
    const logos = new Swiper(".logos", {
      speed: 800,
      duration: 2000,
      centeredSlides: false,
      centerInsufficientSlides: true,
      slidesPerView: 5,
      mode: "horizontal",
      grabCursor: true,
      spaceBetween: 20,
      loop: true,
      autoplay: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
        // when window width is >= 320px
        320: {
          slidesPerView: 2,
        },
        // when window width is >= 480px
        720: {
          slidesPerView: 3,
        },
        // when window width is >= 640px
        840: {
          slidesPerView: 5,
        },
      },
    });

    const slider = new Swiper(".slider", {
      speed: 800,
      duration: 2000,
      centeredSlides: false,
      centerInsufficientSlides: true,
      slidesPerView: 2,
      mode: "horizontal",
      grabCursor: true,
      loop: true,
      autoplay: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
        // when window width is >= 320px
        320: {
          slidesPerView: 1,
        },
        // when window width is >= 480px
        720: {
          slidesPerView: 2,
        },
        // when window width is >= 640px
        840: {
          slidesPerView: 3,
        },
        1280: {
          slidesPerView: 4,
        },
        1520: {
          slidesPerView: 5,
        },
      },
    });

    // Mobile menu enable
    // Multilevel menu functionality
    $(".mobile-icon-wrapper").click(function () {
      $(".menu-wrap").toggleClass("open");
      $(".mobile-icon").toggleClass("active");
      $(".mobile-menu-wrap").toggleClass("show");
      $("body").toggleClass("mobile-menu-opened");
      $("html").toggleClass("mobile-menu-opened");

      $(".icon-dropdown").click(function () {
        $(this).next("ul").toggleClass("slide");
        $(".nav").toggleClass("slide-back");
      });
      $(".submenu-wrapper").click(function () {
        $(".nav").toggleClass("slide-back");
        $(".drop-menu").removeClass("slide");
      });
    });

    $(".counter").each(function () {
      var $this = $(this),
        countTo = $this.attr("data-count");
      $({
        countNum: $this.text(),
      }).animate(
        {
          countNum: countTo,
        },
        {
          duration: 4000,
          easing: "linear",
          step: function step() {
            $this.text(Math.floor(this.countNum));
          },
          complete: function complete() {
            $this.text(this.countNum); //alert('finished');
          },
        }
      );
    });

    // FAQ animated
    let sliderOpen = $('.openSlide');
    sliderOpen.hide();
    sliderOpen.eq(0).show();
    $('.questions.active').eq(0).find('.icon').addClass('rotate-180');
    
    $('.questions').on('click', function () {
      let $clickedQuestion = $(this);
      let $clickedContent = $clickedQuestion.next('.openSlide');
      let isActive = $clickedQuestion.hasClass('active');
      
      // Close all other questions
      $('.questions').not($clickedQuestion).removeClass('active').find('.icon').removeClass('rotate-180');
      $('.openSlide').not($clickedContent).slideUp();
      
      // Toggle the clicked question
      $clickedQuestion.toggleClass('active');
      $clickedQuestion.find('.icon').toggleClass('rotate-180');
      $clickedContent.slideToggle();
    })
  });
  
  const convertImages = (query, callback) => {
    const images = document.querySelectorAll(query);

    images.forEach((image) => {
      fetch(image.src)
        .then((res) => res.text())
        .then((data) => {
          const parser = new DOMParser();
          const svg = parser
            .parseFromString(data, "image/svg+xml")
            .querySelector("svg");

          if (image.id) svg.id = image.id;
          if (image.className) svg.classList = image.classList;

          image.parentNode.replaceChild(svg, image);
        })
        .then(callback)
        .catch((error) => console.error(error));
    });
  };

  convertImages("img.injectable");
})(jQuery);