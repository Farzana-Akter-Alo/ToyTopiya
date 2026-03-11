import React from "react";
// import BoxBoyImg from "../../assets/image-boxboy.jpg";
import Toys from "../../assets/toys.jpeg";
import { Link } from "react-router";

const Banner1 = () => {
  return (
    <div
      className="w-full h-[600px] bg-cover bg-center relative"
      style={{ backgroundImage: `url(${Toys})` }}
    >
      <div className="absolute inset-0 bg-black/30">
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
            Big New Year Sale!
          </h1>
          <p className="mt-4 text-md md:text-xl text-white drop-shadow-md">
            Get up to 50% off on all kids' toys
          </p>
          <Link to="/category">
            <button className="mt-6 px-8 py-2 text-white font-bold text-lg bg-[var(--gradient-base-background-2)] rounded-3xl hover:bg-[var(--gradient-base-background-4)] transition">
              Shop Now
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Banner1;
