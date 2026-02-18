import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function PartnerSlider({ items }) {
  return (
    <Swiper
      className="partner-slider"
      modules={[Autoplay]}
      slidesPerView={2}
      spaceBetween={14}
      loop
      speed={900}
      autoplay={{ delay: 2200, disableOnInteraction: false }}
      breakpoints={{ 768: { slidesPerView: 4 }, 1200: { slidesPerView: 6 } }}
    >
      {[...items, ...items].map((item, index) => (
        <SwiperSlide key={`${item}-${index}`}>
          <div className="partner-item">{item}</div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
