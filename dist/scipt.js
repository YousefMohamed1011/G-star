document.addEventListener("DOMContentLoaded", function () {
  const swiper = new Swiper(".featured-products-slider", {
    slidesPerView: 4,
    spaceBetween: 10,
    loop: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      prevEl: ".swiper-button-prev",
      nextEl: ".swiper-button-next",
    },
    breakpoints: {
      320: {
        slidesPerView: 2,
        spaceBetween: 10,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 15,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
      1280: {
        slidesPerView: 4,
        spaceBetween: 20,
      },
    },
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const swiper = new Swiper(".latest-jewelry-carousel", {
    loop: true,
    spaceBetween: 20,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 10,
      },
      576: {
        slidesPerView: 2,
        spaceBetween: 12,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 15,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
      1280: {
        slidesPerView: 4,
        spaceBetween: 20,
      },
    },
  });
});

const track = document.getElementById("testimonial-track");
const slides = document.querySelectorAll("#testimonialSlider .box");
const totalSlides = slides.length;
const currentSpan = document.getElementById("testimonial-current");
const totalSpan = document.getElementById("testimonial-total");
const dotsContainer = document.getElementById("testimonial-dots");

let index = 0;

totalSpan.textContent = String(totalSlides).padStart(2, "0");

slides.forEach((_, i) => {
  const dot = document.createElement("div");
  dot.className =
    "w-[40px] h-1 rounded-full cursor-pointer " +
    (i === 0 ? "bg-[#95663D]" : "bg-gray-300");
  dot.addEventListener("click", () => goToSlide(i));
  dotsContainer.appendChild(dot);
});

function goToSlide(i) {
  index = i;
  track.style.transform = `translateX(-${index * 100}%)`;
  updatePagination();
}

function updatePagination() {
  currentSpan.textContent = String(index + 1).padStart(2, "0");
  dotsContainer.querySelectorAll("div").forEach((dot, i) => {
    dot.className =
      "w-[40px] h-1 rounded-full cursor-pointer " +
      (i === index ? "bg-[#95663D]" : "bg-gray-300");
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const swiper = new Swiper(".latest-products-slider", {
    loop: true,
    spaceBetween: 20,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 10,
      },
      576: {
        slidesPerView: 2,
        spaceBetween: 15,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 15,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
      1280: {
        slidesPerView: 4,
        spaceBetween: 20,
      },
    },
  });
});

function jewelrySliderInit() {
  const swiper = new Swiper(".jewelry-swiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    centeredSlides: false,
    breakpoints: {
      640: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
      1024: {
        slidesPerView: 1,
        spaceBetween: 40,
      },
    },
    navigation: {
      nextEl: ".jewelry-next",
      prevEl: ".jewelry-prev",
    },
    on: {
      init: function () {
        document.querySelectorAll(".custom-swiper-button").forEach((btn) => {
          btn.style.opacity = "1";
          btn.style.pointerEvents = "auto";
        });
      },
    },
  });
}

document.addEventListener("DOMContentLoaded", function () {
  if (document.querySelector(".jewelry-swiper")) {
    jewelrySliderInit();
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const swiper = new Swiper(".luxury-brands-carousel", {
    loop: true,
    spaceBetween: 20,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      320: {
        slidesPerView: 2,
        spaceBetween: 10,
      },
      576: {
        slidesPerView: 3,
        spaceBetween: 15,
      },
      768: {
        slidesPerView: 4,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 5,
        spaceBetween: 20,
      },
      1280: {
        slidesPerView: 6,
        spaceBetween: 20,
      },
    },
  });
});

const menuButton = document.getElementById("menuButton");
const closeMenu = document.getElementById("closeMenu");
const mobileMenu = document.getElementById("mobileMenu");
const overlay = document.getElementById("overlay");

function openMenu() {
  mobileMenu.classList.remove("translate-x-full");
  overlay.classList.remove("opacity-0", "pointer-events-none");
  overlay.classList.add("opacity-50", "pointer-events-auto");
  document.body.style.overflow = "hidden";
}

function closeMenuFunc() {
  mobileMenu.classList.add("translate-x-full");
  overlay.classList.remove("opacity-50", "pointer-events-auto");
  overlay.classList.add("opacity-0", "pointer-events-none");
  document.body.style.overflow = "auto";
}

menuButton.addEventListener("click", openMenu);
closeMenu.addEventListener("click", closeMenuFunc);
overlay.addEventListener("click", closeMenuFunc);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeMenuFunc();
  }
});

function toggleAccordion(button) {
  const container = button.closest(".w-full");
  const content = button.nextElementSibling;
  const icon = button.querySelector("svg");

  container.querySelectorAll("button").forEach((btn) => {
    btn.classList.remove("bg-[#F7F2E9]");
    btn.nextElementSibling.classList.add("hidden");

    const svg = btn.querySelector("svg");
    if (svg) {
      svg.innerHTML = `
        <circle cx="17" cy="17.3711" r="17" fill="#CE9461"/>
        <path d="M17 6.37109L18.9601 15.411L28 17.3711L18.9601 19.3312L17 28.3711L15.0399 19.3312L6 17.3711L15.0399 15.411L17 6.37109Z" fill="#FFF5E0"/>
      `;
    }
  });

  if (content.classList.contains("hidden")) {
    content.classList.remove("hidden");

    if (icon) {
      icon.innerHTML = `
        <g opacity="0.61">
          <circle cx="17" cy="17.3711" r="17" fill="#CE9461"/>
          <path d="M17 15.3711L19 15.8711L28 17.3711L19 18.8711L17 19.3711L15 18.8711L6 17.3711L15 15.8711L17 15.3711Z" fill="#FFF5E0"/>
        </g>
      `;
    }
  } else {
    content.classList.add("hidden");

    if (icon) {
      icon.innerHTML = `
        <circle cx="17" cy="17.3711" r="17" fill="#CE9461"/>
        <path d="M17 6.37109L18.9601 15.411L28 17.3711L18.9601 19.3312L17 28.3711L15.0399 19.3312L6 17.3711L15.0399 15.411L17 6.37109Z" fill="#FFF5E0"/>
      `;
    }
  }
}

const trendySwiper = new Swiper(".trendyArticlesSwiper", {
  slidesPerView: 3,
  spaceBetween: 20,
  loop: true,
  navigation: {
    nextEl: ".trendy-next",
    prevEl: ".trendy-prev",
  },
  breakpoints: {
    1024: {},
    768: { slidesPerView: 2 },
    0: { slidesPerView: 1 },
  },
});

const blogSwiper = new Swiper(".swiper", {
  slidesPerView: 3,
  spaceBetween: 23,
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
      spaceBetween: 15,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 23,
    },
  },
});
