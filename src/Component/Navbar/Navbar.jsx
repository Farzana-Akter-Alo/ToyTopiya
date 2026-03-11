import React, { useState } from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="navbar rounded-xl text-black">
          {/* LEFT */}
          <div className="navbar-start">
            <h1 className="text-[var(--gradient-base-accent-3)] text-3xl font-extrabold ">
              ToyTopiya{" "}
              <span className="text-[var(--gradient-base-accent-2)]">.</span>
            </h1>
          </div>

          {/* CENTER MENU */}
          <div className="navbar-center hidden md:flex">
            <ul className="menu menu-horizontal gap-8 font-semibold text-[16px]  items-center">
              <NavLink
                to="/"
                className=" hover:text-[var(--gradient-base-accent-2)]"
              >
                Home
              </NavLink>

              <NavLink
                to="/category"
                className=" hover:text-[var(--gradient-base-accent-2)]"
              >
                Category
              </NavLink>

              {/* ✅ DROPDOWN */}
              <div className="relative ">
                <button
                  onClick={() => setOpen(!open)}
                  className="cursor-pointer flex items-center hover:text-[var(--gradient-base-accent-2)]"
                >
                  Pages ▾
                </button>

                {open && (
                  <ul className="absolute top-8 left-0 bg-white rounded shadow w-40 p-2 z-50">
                    <li className="hover:text-[var(--gradient-base-accent-2)]">
                      <NavLink to="/about" onClick={() => setOpen(false)}>
                        About
                      </NavLink>
                    </li>
                    <li className="hover:text-[var(--gradient-base-accent-2)]">
                      <NavLink
                        to="/terms & condition"
                        onClick={() => setOpen(false)}
                      >
                        Terms & Conditions
                      </NavLink>
                    </li>
                    <li className="hover:text-[var(--gradient-base-accent-2)]">
                      <NavLink to="/faq" onClick={() => setOpen(false)}>
                        FAQ
                      </NavLink>
                    </li>
                    <li className="hover:text-[var(--gradient-base-accent-2)]">
                      <NavLink to="/contact" onClick={() => setOpen(false)}>
                        Contact
                      </NavLink>
                    </li>
                  </ul>
                )}
              </div>
              <NavLink
                to="/my profile"
                className="hover:text-[var(--gradient-base-accent-2)]"
              >
                My profile
              </NavLink>
            </ul>
          </div>

          {/* RIGHT */}
          <div className="navbar-end">
            <button className="font-bold btn bg-[var(--gradient-base-background-2)] hover:bg-[var(--gradient-base-background-4)]  text-white text-[16px] px-8">
              Login
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
