import { Swiper } from 'swiper';
import 'swiper/css';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css/pagination';


document.querySelectorAll('.btn-prev, .btn-next').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.currentTarget.blur();
  });
});

const initTestimonialsSwiper = () => {
  const container = document.querySelector('.swiper-testimonials');
  if (!container) return;

  new Swiper(container, {
    modules: [Navigation, Pagination],

    navigation: {
      nextEl: '.btn-next',
      prevEl: '.btn-prev',
    },

    pagination: {
      el: '.pagination-swiper',
      clickable: true,
    },

    loop: true,
    spaceBetween: 20,
    speed: 800,


    breakpoints: {

      0: { slidesPerView: 1 },

      1442: { slidesPerView: 2 },
    },
  });
};

window.addEventListener('load', initTestimonialsSwiper);
