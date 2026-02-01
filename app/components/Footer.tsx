"use client";
import { FaInstagram, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Button from "./Button";
import scrollToSection from "@/utils/scrollToSection";

const Footer = () => {
  return (
    <footer className="bg-[#232825] text-white w-3/4 mx-auto px-6 sm:px-10 lg:px-16 py-16 lg:py-20 sm:w-11/12 lg:w-3/4">
      
      {/* Top section */}
      <div className="flex flex-col lg:flex-row justify-between gap-16">
        
        {/* Left */}
        <div className="space-y-8">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-medium">
            Editor
          </h2>

          <Button
            data="Book a call"
            normalBgColor="#393e3b"
            normalTextColor="#fff"
            hoverColor="#fff"
            hoverTextColor="#000"
            link=""
          />
        </div>

        {/* Right */}
        <div className="flex flex-col sm:flex-row gap-16 lg:gap-24">
          
          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-xl lg:text-2xl font-medium">Contact</h4>
            <p className="text-white/70 text-base hover:text-white transition cursor-pointer">
              hi@editor.com
            </p>
            <p className="text-white/70 text-base hover:text-white transition cursor-pointer">
              07713349872
            </p>
            <div className="flex gap-5 pt-2">
              <FaInstagram className="text-xl hover:scale-110 transition cursor-pointer" />
              <FaXTwitter className="text-xl hover:scale-110 transition cursor-pointer" />
              <FaTiktok className="text-xl hover:scale-110 transition cursor-pointer" />
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="text-xl lg:text-2xl font-medium">Quick links</h4>
            <div className="flex gap-12">
              <div className="space-y-2 text-white/70">
                <p onClick={() => scrollToSection("services")} className="hover:text-white cursor-pointer">Services</p>
                <p onClick={() => scrollToSection("benefits")} className="hover:text-white cursor-pointer">Benefits</p>
                <p onClick={() => scrollToSection("projects")} className="hover:text-white cursor-pointer">Projects</p>
              </div>
              <div className="space-y-2 text-white/70">
                <p onClick={() => scrollToSection("faqs")} className="hover:text-white cursor-pointer">FAQs</p>
                <p onClick={() => scrollToSection("pricing")} className="hover:text-white cursor-pointer">Pricing</p>
                <p onClick={() => scrollToSection("testimonials")} className="hover:text-white cursor-pointer">Testimonials</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/20 my-12" />

      {/* Bottom */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between text-sm text-white/70">
        <p>© 2025 Editor. All rights reserved.</p>
        <p className="lg:text-right">
          Designed by JJ Gerrish · Development & customization by Pronoy
        </p>
      </div>

    </footer>
  );
};

export default Footer;
