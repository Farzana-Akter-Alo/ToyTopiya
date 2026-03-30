import React, { useState } from "react";
import { NavLink } from "react-router";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const Navbar = () => {
  const [pagesOpen, setPagesOpen] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="navbar rounded-xl relative">
          {/* LEFT */}
          <div className="navbar-start">
            <h1 className="text-[var(--gradient-base-accent-3)] text-2xl md:text-3xl font-extrabold ">
              ToyTopiya
              <span className="text-[var(--gradient-base-accent-2)]">.</span>
            </h1>
          </div>

          {/* CENTER MENU */}
          <div className="navbar-center hidden md:flex">
            <ul className="menu menu-horizontal gap-8 font-semibold text-gray-600 text-[16px]  items-center">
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
                  onClick={() => setPagesOpen(!pagesOpen)}
                  className="cursor-pointer flex items-center gap-1 hover:text-[var(--gradient-base-accent-2)]"
                >
                  Pages {""}
                  {pagesOpen ? (
                    <FaChevronUp className="text-xs mt-1" />
                  ) : (
                    <FaChevronDown className="text-xs mt-1" />
                  )}
                </button>

                {pagesOpen && (
                  <ul className="absolute top-8 left-0 bg-white rounded shadow w-40 p-2 z-50">
                    <li className="hover:text-[var(--gradient-base-accent-2)]">
                      <NavLink to="/about" onClick={() => setOpen(false)}>
                        About
                      </NavLink>
                    </li>
                    <li className="hover:text-[var(--gradient-base-accent-2)]">
                      <NavLink
                        to="/terms-condition"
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
                to="/my-profile"
                className="hover:text-[var(--gradient-base-accent-2)]"
              >
                My profile
              </NavLink>
            </ul>
          </div>

          {/* RIGHT */}
          <div className="navbar-end">
            <button className=" hidden md:block font-bold btn bg-[var(--gradient-base-background-2)] hover:bg-[var(--gradient-base-background-4)]  text-white text-[16px] px-8">
              Login
            </button>
            <button
              className="md:hidden text-2xl text-[var(--gradient-base-accent-2)]"
              onClick={() => setOpen(!open)}
            >
              <GiHamburgerMenu />
            </button>
            {/* menu for mobile  */}

            {open && (
              <div className="md:hidden bg-white shadow rounded mt-2 absolute top-full shadow-lg z-50 transition-all duration-300">
                <ul className="flex flex-col p-2 gap-2 font-semibold text-md text-white bg-[var(--gradient-base-accent-2)] rounded-md ">
                  <NavLink to="/">Home</NavLink>
                  <NavLink to="/category">Category</NavLink>
                  <NavLink to="/about">About</NavLink>
                  <NavLink to="/terms-condition">Terms & Conditions</NavLink>
                  <NavLink to="/faq">FAQ</NavLink>
                  <NavLink to="/contact">Contact</NavLink>
                  <NavLink to="/my-profile">My Profile</NavLink>
                  <NavLink
                    to="/login"
                    className="font-bold btn bg-[var(--gradient-base-background-2)] hover:bg-[var(--gradient-base-background-4)]  text-white text-md px-8"
                  >
                    Login
                  </NavLink>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
