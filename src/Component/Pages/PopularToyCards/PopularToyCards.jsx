import React from "react";
import { NavLink } from "react-router";

const PopularToyCards = ({ toy }) => {
  const { toyName, availableQuantity, pictureURL, price, rating, toyId } = toy;
  return (
    <div>
      <div className="bg-white rounded-md">
        <img
          className="rounded-t-md w-full h-full md:h-[250px]"
          src={pictureURL}
          alt=""
        />
        <div className="px-4">
          <h2 className="text-md md:text-lg font-bold mt-3">{toyName}</h2>

          <div className="flex justify-between">
            <p className="text-sm md:text-md font-semibold">
              {" "}
              Rating:{" "}
              <span className="text-orange-300 font-bold">{rating}</span>
            </p>

            <p className="text-sm md:text-md font-semibold">
              Quantity:{" "}
              <span className="text-[var(--gradient-base-accent-2)] font-bold">
                {availableQuantity}
              </span>
            </p>
          </div>

          <div className="flex justify-between items-center">
            <p className="font-bold text-[var(--gradient-base-accent-3)] pt-4 md:pt-6 pb-4 md:pb-6">
              ${price}
            </p>
            <NavLink
              to={`/toy/${toyId}`}
              className="font-bold bg-[var(--gradient-base-background-2)] hover:bg-[var(--gradient-base-background-4)]  text-white rounded-3xl text-xs sm:text-sm lg:text-md px-4 py-2 md:px-6 md:py-3"
            >
              View More
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopularToyCards;
