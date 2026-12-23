import React from "react";
import { FaLinkedinIn } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="flex justify-center h-[30vh] px-[30px] bg-primary-pinkmist not-last-of-type:w-full py-12">
      {/* wrapper */}
      <div>
        {/*  upper box */}
        <div className=" text-gray-700 max-w-8xl w-full mx-auto px-[4%] flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Brand Name  */}
          <div className="font-poppins">
            <span className="text-secondary-rose font-bold text-xl uppercase ">
              Hay Thi Ko Ko
            </span>
          </div>
          <div></div>
          <div></div>
          <div></div>
          {/* letscreatediv */}
          <div></div>
        </div>
        {/* lowerline */}
        <p className="text-gummetal text-xs mt-1">
          © 2026 All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
