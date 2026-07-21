import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import SectionTitle from '../common/SectionTitle';

const TestimonialsSection = ({ testimonials = [] }) => (
  <section className="bg-slate-950 py-24 text-white">
    <div className="container-padding mx-auto">
      <SectionTitle align="center" eyebrow="Feedback" title="What collaborators value" description="Stackholders Review." />
      <Swiper modules={[Pagination]} pagination={{ clickable: true }} spaceBetween={24} slidesPerView={1} breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}>
        {testimonials.map((item) => (
          <SwiperSlide key={item.quote}>
            <div className="min-h-56 rounded-[2rem] border border-white/10 bg-white/5 p-7">
              <p className="text-lg leading-8 text-slate-200">“{item.quote}”</p>
              <p className="mt-6 font-bold text-orange-400">{item.author}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </section>
);

export default TestimonialsSection;
