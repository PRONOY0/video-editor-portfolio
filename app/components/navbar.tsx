"use client";
import { useState } from "react";
import Button from "./Button";
import scrollToSection from "@/utils/scrollToSection";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (section: string) => {
    scrollToSection(section);
    setIsOpen(false);
  };

  return (
    <>
      {/* NAVBAR */}
      <div className="lg:w-3/4 w-full flex justify-between items-center p-10 relative z-50">
        <a href="" className="text-[#232825] font-medium text-5xl">
          Editor
        </a>

        {/* DESKTOP NAV */}
        <div className="lg:flex gap-8 w-fit hidden">
          {["services", "benefits", "projects", "pricing"].map((item) => (
            <span
              key={item}
              onClick={() => scrollToSection(item)}
              className="text-xl text-[#232825] cursor-pointer hover:-translate-y-2 hover:scale-105 transition-transform duration-300"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </span>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button
            link="pricing"
            data="Choose your plan"
            hoverColor="#232825"
            hoverTextColor="#fff"
            normalBgColor="#d9d8d4"
            normalTextColor="#000"
          />
        </div>

        {/* BURGER BUTTON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden flex flex-col justify-between w-8 h-6 z-50"
        >
          <span
            className={`h-1 bg-[#232825] rounded transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2.5" : ""
              }`}
          />
          <span
            className={`h-1 bg-[#232825] rounded transition-all duration-300 ${isOpen ? "opacity-0" : ""
              }`}
          />
          <span
            className={`h-1 bg-[#232825] rounded transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2.5" : ""
              }`}
          />
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`fixed top-0 right-0 h-screen w-screen bg-[#d9d8d4] transform transition-transform duration-500 ease-in-out z-40
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex flex-col justify-center items-center h-full gap-10">
          {["services", "benefits", "projects", "pricing"].map((item) => (
            <span
              key={item}
              onClick={() => handleScroll(item)}
              className="text-4xl font-medium text-[#232825] cursor-pointer hover:scale-105 transition-transform"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </span>
          ))}

          <Button
            link="pricing"
            data="Choose your plan"
            hoverColor="#232825"
            hoverTextColor="#fff"
            normalBgColor="#232825"
            normalTextColor="#fff"
          />
        </div>
      </div>
    </>
  );
};

export default Navbar;
