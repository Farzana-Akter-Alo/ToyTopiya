import React from "react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Toys from "../../assets/toys.jpeg";
import Toys2 from "../../assets/toys2.jpeg";
import Toys3 from "../../assets/toys3.jpeg";
import Toys4 from "../../assets/toys4.jpeg";
import { Link } from "react-router";

const Slider = () => {
  return (
    <Swiper
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000 }}
      modules={[Pagination, Autoplay]}
    >
      <SwiperSlide>
        <div className="relative">
          <img
            className=" w-3xl md:w-full h-[200px] md:h-[450px] lg:h-[600px] object-cover"
            src={Toys}
            alt=""
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-lg">
              Big New Year Sale!
            </h2>
            <p className="mt-4 text-sm md:text-xl text-white drop-shadow-md">
              Get up to 50% off{" "}
            </p>
            <Link to="/category" className="pb-14">
              <button className="mt-6 px-4 md:px-6 lg:px-8 py-2 text-white font-bold text-sm md:text-md lg:text-lg bg-[var(--gradient-base-background-2)] rounded-3xl hover:bg-[var(--gradient-base-background-4)] transition">
                Shop Now
              </button>
            </Link>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="relative">
          <img
            className="w-3xl md:w-full h-[200px] md:h-[450px] lg:h-[600px] object-cover"
            src={Toys2}
            alt=""
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <h2 className="text-xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-lg">
              Fun Toys for Every Kid!
            </h2>
            <p className="mt-4 text-sm md:text-xl text-white drop-shadow-md">
              Explore our latest collection and make playtime magical
            </p>
            <Link to="/category" className="pb-14">
              <button className="mt-6 px-4 md:px-6 lg:px-8 py-2 text-white font-bold text-sm md:text-md lg:text-lg bg-[var(--gradient-base-background-2)] rounded-3xl hover:bg-[var(--gradient-base-background-4)] transition">
                Shop Now
              </button>
            </Link>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="relative">
          <img
            className="w-3xl md:w-full h-[200px] md:h-[450px] lg:h-[600px] object-cover"
            src={Toys4}
            alt=""
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <h2 className="text-xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-lg">
              Limited Time Toy Deals!
            </h2>
            <p className="mt-4 text-sm md:text-xl text-white drop-shadow-md">
              Grab your favorite toys before the offer ends
            </p>
            <Link to="/category" className="pb-14">
              <button className="mt-6 px-4 md:px-6 lg:px-8 py-2 text-white font-bold text-sm md:text-md lg:text-lg bg-[var(--gradient-base-background-2)] rounded-3xl hover:bg-[var(--gradient-base-background-4)] transition">
                Shop Now
              </button>
            </Link>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
};

export default Slider;
