import React from "react";
import { FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="mt-10 bg-white md:bg-[var(--gradient-base-background-4)] rounded p-8">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-6">
        <h2 className="md:text-white text-[var(--gradient-base-background-4)] text-md md:text-xl font-extrabold">
          ToyTopiya
          <span className="text-[var(--gradient-base-accent-2)]">.</span>
        </h2>
        <nav className="grid grid-cols-1 md:grid-flow-col gap-2 md:gap-10 text-sm md:text-[16px] text-gray-600 md:text-gray-800 font-semibold md:font-normal">
          <Link to="about" className="link link-hover">
            About{" "}
          </Link>
          <Link to="terms-condition" className="link link-hover">
            Terms & Condition
          </Link>
          <Link to="faq" className="link link-hover">
            FAQ
          </Link>
          <Link to="contact" className="link link-hover">
            Contact
          </Link>
        </nav>
        <nav>
          <div className="grid grid-flow-col gap-4 text-lg md:text-2xl text-gray-700">
            <a href="https://www.youtube.com/">
              <FaYoutube />
            </a>
            <a href="https://x.com/">
              <FaXTwitter />
            </a>
            <a href="https://www.facebook.com/">
              <FaFacebook />
            </a>
            <a href="https://www.instagram.com/">
              <FaInstagram />
            </a>
            <a href="https://www.tiktok.com/en/">
              <FaTiktok />
            </a>
          </div>
        </nav>
      </div>

      <p className="text-xs text-sm mt-10 md:mt-6 md:text-sm text-center opacity-60 md:opacity-50">
        Copyright © {new Date().getFullYear()} - All right reserved by ACME
        Industries Ltd
      </p>
    </footer>
  );
};

export default Footer;
