import React, { useEffect, useState } from "react";
import News from "./News";

const Update = () => {
  const [updates, setUpdates] = useState([]);

  useEffect(() => {
    fetch("/update.json")
      .then((res) => res.json())
      .then((data) => setUpdates(data));
  }, []);
  return (
    <div className="">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-center font-bold mt-6 mb-6 md:mt-16 md:mb-16 text-[var(--gradient-base-accent-2)]">
          Our Fun And Exciting Updates
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {updates.map((update) => (
            <News key={update.id} update={update} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Update;
