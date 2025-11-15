AOS.init();

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

var slides = document.querySelectorAll(".slide");
var buttons = document.querySelectorAll(".slider-btn");
let currentSlide = 1;

var manualNav = function (manual) {
  slides.forEach(function (slide) {
    slide.classList.remove("active");

    buttons.forEach((btn) => {
      btn.classList.remove("active");
    });
  });

  slides[manual].classList.add("active");
  buttons[manual].classList.add("active");
};

buttons.forEach(function (btn, i) {
  btn.addEventListener("click", function () {
    manualNav(i);
    currentSlide = i;
  });
});

var repeat = function (activeClass) {
  let active = document.getElementsByClassName("active");

  let i = 1;
  var repeater = function () {
    setTimeout(function () {
      [...active].forEach(function (activeSlide) {
        activeSlide.classList.remove("active");
      });

      slides[i].classList.add("active");
      buttons[i].classList.add("active");
      i++;

      if (slides.length == i) {
        i = 0;
      }
      if (i >= slides.length) {
        return;
      }
      repeater();
    }, 5000);
  };
  repeater();
};
repeat();

const newsData = {
  1: {
    title: "The launching of Dior's perfume: Dior Rose Star",
    content:
      "Dior merilis wangi baru bernama Rose Star dari lini Collection Privée Christian Dior. Parfum ini punya 5 aspek mawar (citrus, spice, fruit, honey, dan “umami” khas) yang membuatnya unik dan elegan. Rose Star ini digambarkan seperti “mawar yang bersinar” — glam elegan + sentuhan magis.",
    image: "Assets/dior rose star.webp",
  },
  2: {
    title: "Tren Parfum Musim Panas 2025",
    content:
      "Di musim panas 2025, aroma vanila gelap dan kompleks makin jadi favorit — kombinasi daun vanila + amber hitam + lada merah muda + ketumbar. Buah-buahan segar seperti pir, prem, ceri, markisa, dan jambu biji juga jadi top notes favorit karena memberi kesan segar dan ringan. Musk kembali populer sebagai “jantung emosional” parfum modern: ada yang varian musk lembut, ada juga versi “new clean” yang segar dan netral.",
    image: "",
  },
  3: {
    title: "The most viral perfume for women in 2025",
    content:
      "Menurut Liputan tren lokal, parfum seperti YSL Libre Le Parfum jadi salah satu yang viral dan paling dicari cewek-cewek di 2025. Kombinasi lavender, jeruk mandarin, dan vanila di Libre Le Parfum membuatnya terasa hangat, sensual, dan tetap elegan.",
    image: "Assets/images/news-3.png",
  },
  4: {
    title: "Generasi Z dan Revolusi Parfum",
    content:
      "Menurut El País, Gen Z mengubah cara pandang parfum: sekarang lebih sebagai ekspresi emosional dan personal, bukan hanya wangi “cantik”. Mereka banyak beli parfum secara “blind buy” (membeli tanpa uji coba) karena percaya influencer dan “scent twins” di media sosial",
    image: "Assets/images/news-4.png",
  },
};

function goToNewsDetail(newsId) {
  localStorage.setItem("selectedNewsId", newsId);
  window.location.href = "news-detail.html";
}

function loadNewsDetail() {
  const newsId = localStorage.getItem("selectedNewsId");
  if (newsId && newsData[newsId]) {
    const news = newsData[newsId];
    document.getElementById("news-title").textContent = news.title;
    document.getElementById("news-content").textContent = news.content;
    document.getElementById("news-image").src = news.image;
  } else {
    document.getElementById("news-title").textContent = "News Not Found";
    document.getElementById("news-content").textContent =
      "The news you are looking for does not exist";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.includes("news-detail.html")) {
    loadNewsDetail();
  }
});
