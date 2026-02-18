import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function TestimonialSlider({ items }) {
  return (
    <Swiper
      className="testimonial-slider"
      modules={[Autoplay, Pagination]}
      slidesPerView={1}
      spaceBetween={16}
      loop
      autoplay={{ delay: 4200, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      breakpoints={{ 900: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } }}
    >
      {items.map((item) => (
        <SwiperSlide key={item.name}>
          <article className="card testimonial-card">
            <p>"{item.quote}"</p>
            <h3>{item.name}</h3>
            <span>{item.designation}</span>
          </article>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
