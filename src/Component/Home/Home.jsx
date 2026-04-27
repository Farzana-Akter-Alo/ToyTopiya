import React from "react";
import Banner1 from "../Banner/Banner1";
import Slider from "../Slider/Slider";
import PopularToy from "../Pages/PopularToy/PopularToy";
import CustomerReview from "../Pages/CustomerReview/CustomerReview";
import Update from "../Pages/Update/Update";

const Home = () => {
  return (
    <div className="">
      <Slider />
      <PopularToy />
      <CustomerReview />
      <Update />
    </div>
  );
};

export default Home;
