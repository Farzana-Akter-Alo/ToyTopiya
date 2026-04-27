import React, { useEffect, useState } from "react";
import PopularToyCards from "../PopularToyCards/PopularToyCards";
import { Link, NavLink } from "react-router";

const PopularToy = () => {
  const [toys, setToys] = useState([]);
  useEffect(() => {
    fetch("/toy.json")
      .then((res) => res.json())
      .then((data) => setToys(data));
  }, []);
  const popularToys = toys.slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4">
      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-center font-bold mt-6 mb-6 md:mt-16 md:mb-16 text-[var(--gradient-base-accent-2)]">
        Popular Toys
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
        {" "}
        {popularToys.map((toy) => (
          <PopularToyCards key={toy.toyId} toy={toy} />
        ))}{" "}
      </div>
    </div>
  );
};

export default PopularToy;
