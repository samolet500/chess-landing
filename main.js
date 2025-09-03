// Runnig Line
class RunnigLine {
  constructor(selector, speed = 20) {
    this.runnigLine = document.querySelector(selector);
    if (!this.runnigLine) return;

    // дублируем содержимое для зацикливания
    this.runnigLine.innerHTML += this.runnigLine.innerHTML;

    // задаём скорость
    this.runnigLine.style.animationDuration = speed + "s";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Running line - top
  new RunnigLine("#runnig-line-top", 40);

  // Running line - bottom
  new RunnigLine("#runnig-line-bottom", 40);

  // participants Swiper
  const participantsSwiperElement = document.getElementById(
    "participants-swiper"
  );
  const participantsSwiperControlElement = document.querySelector(
    ".section-participants__swiper-control"
  );

  if (participantsSwiperElement && participantsSwiperControlElement) {
    const participantsSwiper = new Swiper(participantsSwiperElement, {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      autoplay: {
        delay: 4000,
        pauseOnMouseEnter: true,
      },
      speed: 800,

      // Responsive breakpoints
      breakpoints: {
        // when window width is >= 320px
        501: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        769: {
          slidesPerView: 3,
          spaceBetween: 20,
        },
      },

      // functions
      on: {
        init: function () {
          participantsSwiperControlElement.querySelector(
            ".swiper-control__total"
          ).textContent = this.slides.length;
          participantsSwiperControlElement.querySelector(
            ".swiper-control__current"
          ).textContent = this.realIndex + 1;
        },
        slideChange: function () {
          participantsSwiperControlElement.querySelector(
            ".swiper-control__current"
          ).textContent = this.realIndex + 1;
        },
      },
    });

    participantsSwiperControlElement
      .querySelector(".swiper-control__btn-prev")
      .addEventListener("click", () => participantsSwiper.slidePrev());
    participantsSwiperControlElement
      .querySelector(".swiper-control__btn-next")
      .addEventListener("click", () => participantsSwiper.slideNext());
  }
  // end - participants Swiper

  // stages Swiper
  let stagesSwiper = null;

  function initStagesSlider() {
    const container = document.getElementById("stages-swiper");

    console.log("is init: ", window.innerWidth, stagesSwiper);

    if (window.innerWidth <= 500 && !stagesSwiper) {
      console.log("here");

      // превращаем блоки в swiper
      container.classList.add("swiper");

      stagesSwiper = new Swiper(container, {
        slidesPerView: 1,
        spaceBetween: 20,
        speed: 800,
        navigation: {
          nextEl: ".swiper-control__btn-next",
          prevEl: ".swiper-control__btn-prev",
        },
        pagination: {
          el: ".swiper-pagination",
        },
      });
    }

    if (window.innerWidth > 500 && stagesSwiper) {
      // уничтожаем swiper, возвращаем grid
      stagesSwiper.destroy(true, true);
      stagesSwiper = null;

      container.classList.remove("swiper");
    }
  }

  window.addEventListener("load", initStagesSlider);
  window.addEventListener("resize", initStagesSlider);
  // end - stages Swiper
});
