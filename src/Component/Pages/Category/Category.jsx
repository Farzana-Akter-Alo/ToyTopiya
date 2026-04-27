import React from "react";
import { NavLink, Outlet } from "react-router";

const Category = () => {
  return (
    <div className=" bg-white">
      <div className="max-w-7xl mx-auto px-4 mt-4">
        <div className="flex gap-6">
          <aside className="w-1/4 flex flex-col gap-4 mt-10 rounded-xl mb-10 py-4 px-6 bg-[var(--gradient-base-background-2)]">
            <NavLink
              className={
                "px-4 py-3 rounded-xl text-white font-semibold shadow-[0_4px_6px_rgba(0,0,0,0.1),0_-4px_6px_rgba(0,0,0,0.1)]"
              }
              to="educational"
            >
              Educational Toys
            </NavLink>
            <NavLink
              className={
                "px-4 py-3 rounded-xl text-white font-semibold shadow-[0_4px_6px_rgba(0,0,0,0.1),0_-4px_6px_rgba(0,0,0,0.1)]"
              }
              to="puzzle"
            >
              Puzzle & Brain Games
            </NavLink>
            <NavLink
              className={
                "px-4 py-3 rounded-xl text-white font-semibold shadow-[0_4px_6px_rgba(0,0,0,0.1),0_-4px_6px_rgba(0,0,0,0.1)]"
              }
              to="remote"
            >
              Remote Control Toys
            </NavLink>
            <NavLink
              className={
                "px-4 py-3 rounded-xl text-white font-semibold shadow-[0_4px_6px_rgba(0,0,0,0.1),0_-4px_6px_rgba(0,0,0,0.1)]"
              }
              to="soft"
            >
              Soft Toys
            </NavLink>
            <NavLink
              className={
                "px-4 py-3 rounded-xl text-white font-semibold shadow-[0_4px_6px_rgba(0,0,0,0.1),0_-4px_6px_rgba(0,0,0,0.1)]"
              }
              to="outdoor"
            >
              Outdoor Toys
            </NavLink>
            <NavLink
              className={
                " px-4 py-3 rounded-xl text-white font-semibold shadow-[0_4px_6px_rgba(0,0,0,0.1),0_-4px_6px_rgba(0,0,0,0.1)]"
              }
              to="craft"
            >
              Art & Craft Kits
            </NavLink>
          </aside>
          <div className="w-3/4 mt-6">
            <Outlet></Outlet>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
