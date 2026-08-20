import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import MediaCard from './MediaCard';

import 'swiper/css';
import 'swiper/css/navigation';

const sliderSettings = {
  modules: [Navigation, Autoplay],
  spaceBetween: 24,
  loop: true,
  speed: 600,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },
  navigation: {
    nextEl: '.swiper-button-next-custom',
    prevEl: '.swiper-button-prev-custom',
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
      spaceBetween: 16,
    },
    480: {
      slidesPerView: 2,
      spaceBetween: 16,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 4,
      spaceBetween: 24,
    },
    1280: {
      slidesPerView: 4,
      spaceBetween: 24,
    },
  },
};

const MediaSlider = ({ title, items = [], type = 'movie', subtitle }) => {
  if (!items || items.length === 0) return null;

  return (
    <section className="py-10">
      <div className="container-custom">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {subtitle}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="swiper-button-prev-custom w-10 h-10 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-primary-500 hover:text-white hover:border-primary-500 dark:hover:bg-primary-600 dark:hover:border-primary-600 transition-all shadow-sm flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Əvvəlki"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              className="swiper-button-next-custom w-10 h-10 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-primary-500 hover:text-white hover:border-primary-500 dark:hover:bg-primary-600 dark:hover:border-primary-600 transition-all shadow-sm flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Növbəti"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <Swiper {...sliderSettings} className="!pb-2">
          {items.map((item) => (
            <SwiperSlide key={item.id}>
              <MediaCard item={item} type={type} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default MediaSlider;
