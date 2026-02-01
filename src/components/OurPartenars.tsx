"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Image from "next/image";
import { Container } from "./ui/Container";

const OurPartenars = () => {
  return (
    <section id="clients" className="py-40 relative overflow-hidden">
      <Container>
        <div className="mb-16">
          <div className="absolute top-1/6 right-0 w-[350px] h-[350px] bg-primary/30 rounded-full blur-[120px] z-0"></div>
          <div className="absolute bottom-1/4 left-0 w-[320px] h-[320px] bg-primary/20 rounded-full blur-[110px] z-0"></div>
          {/* Background Blurs */}

          <h2 className="text-3xl text-center font-bold leading-[1.4] text-gradient sm:text-4xl mb-4">
            عملاؤنا شركاء النجاح
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            نحن سعيدون بالتعاون مع الشركات والمنظمات المتميزة التي تشارك قيمتنا
            والتزامنا بالتميز.
          </p>
        </div>

        <Swiper
          spaceBetween={20}
          slidesPerView={3}
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 10 },
            640: { slidesPerView: 2, spaceBetween: 15 },
            768: { slidesPerView: 3, spaceBetween: 20 },
            1024: { slidesPerView: 4, spaceBetween: 30 },
          }}
          className="p-5 z-10"
        >
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            <SwiperSlide key={i}>
              <Image
                src={`/logo${i}.png`}
                alt="فريق العمل"
                width={500}
                height={500}
                className="object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
};

export default OurPartenars;
