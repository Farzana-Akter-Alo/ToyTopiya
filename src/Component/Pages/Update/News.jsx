import React from "react";
import { NavLink } from "react-router";

const News = ({ update }) => {
  const { id, title, description, date, image } = update;

  const shortText = description.slice(0, 150);
  return (
    <div className="mb-6 sm:mb-8 ">
      <div className="h-full flex flex-col">
        <img className="rounded-xl h-[200px] md:h-[250px]" src={image} alt="" />
        <p className="w-fit text-white bg-[var(--gradient-base-background-4)] mt-4 sm:mt-4 md:mt-6 lg:mt-8  rounded-md px-4 md:px-6 py-1 md:py-2 text-xs sm:text-sm md:text-md">
          {date}
        </p>
        <h3 className="hover:text-[var(--gradient-base-background-2)] pt-2 text-lg sm:text-xl lg:text-2xl font-semibold md:font-bold text-gray-800">
          {title.slice(0, 30)}
          {title.length > 30 && <span className="font-normal">...</span>}
        </h3>
        <p className="pt-3 md:pt-6 text-sm md:text-md flex-grow text-gray-500">
          {shortText}....
        </p>
      </div>
      <NavLink
        to={`/news/${id}`}
        className="font-bold bg-[var(--gradient-base-background-2)] hover:bg-[var(--gradient-base-background-4)]  text-white rounded-3xl text-xs sm:text-sm md:text-md px-4 py-2 md:px-6 md:py-3"
      >
        Read More
      </NavLink>
    </div>
  );
};

export default News;
