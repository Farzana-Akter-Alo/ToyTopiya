import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

const CustomerReview = () => {
  return (
    <div className="mt-10 bg-white md:bg-[var(--gradient-base-background-4)] rounded p-8">
      <Swiper
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        modules={[Pagination, Autoplay]}
      >
        <SwiperSlide>
          <div className="max-w-5xl mx-auto text-center md:text-white ">
            <h2 className="text-2xl md:text-3xl font-extrabold">
              What Customer Says
            </h2>
            <p className=" text-sm font-medium pt-5 md:pt-10 text-gray-700 md:text-white">
              I bought a puzzle toy for my daughter from ToyTopiya. The quality
              was really good, and the delivery was fast. I will definitely buy
              again!
            </p>
            <p className="text-sm md:text-lg font-semibold pt-6 md:pt-4">
              Rating:
              <span className="text-orange-300 font-bold"> 4.5</span>
            </p>
            <p className=" text-sm md:text-lg font-bold">Jessica Marcan</p>
            <p className="text-sm md:text-lg text-[var(--gradient-base-accent-2)] pb-14 font-bold">
              Musician
            </p>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="max-w-5xl mx-auto text-center md:text-white ">
            <h2 className="text-2xl md:text-3xl font-extrabold">
              What Customer Says
            </h2>
            <p className=" text-sm font-medium pt-5 md:pt-10 text-gray-700 md:text-white">
              I bought a puzzle toy for my daughter from ToyTopiya. The quality
              was really good, and the delivery was fast. I will definitely buy
              again!
            </p>
            <p className="text-sm md:text-lg font-semibold pt-6 md:pt-4">
              Rating:
              <span className="text-orange-300 font-bold"> 4.3</span>
            </p>
            <p className=" text-sm md:text-lg font-bold">Alex</p>
            <p className="text-sm md:text-lg text-[var(--gradient-base-accent-2)] pb-14 font-bold">
              Businessman
            </p>
          </div>
        </SwiperSlide>
         <SwiperSlide>
          <div className="max-w-5xl mx-auto text-center md:text-white ">
            <h2 className="text-2xl md:text-3xl font-extrabold">
              What Customer Says
            </h2>
            <p className=" text-sm font-medium pt-5 md:pt-10 text-gray-700 md:text-white">
              I bought a puzzle toy for my daughter from ToyTopiya. The quality
              was really good, and the delivery was fast. I will definitely buy
              again!
            </p>
            <p className="text-sm md:text-lg font-semibold pt-6 md:pt-4">
              Rating:
              <span className="text-orange-300 font-bold"> 4.3</span>
            </p>
            <p className=" text-sm md:text-lg font-bold">Alex</p>
            <p className="text-sm md:text-lg text-[var(--gradient-base-accent-2)] pb-14 font-bold">
              Businessman
            </p>
          </div>
        </SwiperSlide>
         <SwiperSlide>
          <div className="max-w-5xl mx-auto text-center md:text-white ">
            <h2 className="text-2xl md:text-3xl font-extrabold">
              What Customer Says
            </h2>
            <p className=" text-sm font-medium pt-5 md:pt-10 text-gray-700 md:text-white">
              I bought a puzzle toy for my daughter from ToyTopiya. The quality
              was really good, and the delivery was fast. I will definitely buy
              again!
            </p>
            <p className="text-sm md:text-lg font-semibold pt-6 md:pt-4">
              Rating:
              <span className="text-orange-300 font-bold"> 4.3</span>
            </p>
            <p className=" text-sm md:text-lg font-bold">Alex</p>
            <p className="text-sm md:text-lg text-[var(--gradient-base-accent-2)] pb-14 font-bold">
              Businessman
            </p>
          </div>
        </SwiperSlide>

      </Swiper>
    </div>
  );
};

export default CustomerReview;
