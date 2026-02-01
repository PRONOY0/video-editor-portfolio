"use client";
import { FaInstagram, FaTiktok } from "react-icons/fa";
import Button from "./Button";
import { FaXTwitter } from "react-icons/fa6";
import scrollToSection from "@/utils/scrollToSection";

const Footer = () => {
    return (
        <footer className="bg-[#232825] text-white px-16 py-20 w-3/4">
            {/* Top section */}
            <div className="flex justify-between items-start">
                {/* Left */}
                <div className="space-y-8">
                    <h2 className="text-6xl font-medium">Editor</h2>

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
                <div className="flex gap-24">
                    {/* Contact */}
                    <div className="space-y-4">
                        <h4 className="text-2xl font-medium">Contact</h4>
                        <p className="text-white/70 text-lg hover:text-white transition-colors duration-300 cursor-pointer">hi@editor.com</p>
                        <p className="text-white/70 text-lg hover:text-white transition-colors duration-300 cursor-pointer">07713349872</p>
                        <div className="flex justify-evenly gap-4">
                            <FaInstagram className="text-xl hover:scale-110 hover:-translate-y-1 transition-all duration-300 cursor-pointer" />
                            <FaXTwitter className="text-xl hover:scale-110 hover:-translate-y-1 transition-all duration-300 cursor-pointer" />
                            <FaTiktok className="text-xl hover:scale-110 hover:-translate-y-1 transition-all duration-300 cursor-pointer" />
                        </div>
                    </div>

                    {/* Quick links */}
                    <div className="space-y-4">
                        <h4 className="text-2xl font-medium">Quick links</h4>
                        <div className="flex gap-16">
                            <div className="space-y-2 text-white/70">
                                <div className="text-white/70 text-lg hover:text-white transition-colors duration-300 cursor-pointer" onClick={()=>{scrollToSection("services")}}>Services</div>
                                <div className="text-white/70 text-lg hover:text-white transition-colors duration-300 cursor-pointer" onClick={()=>{scrollToSection("benefits")}}>Benefits</div>
                                <div className="text-white/70 text-lg hover:text-white transition-colors duration-300 cursor-pointer" onClick={()=>{scrollToSection("projects")}}>Projects</div>
                            </div>
                            <div className="space-y-2 text-white/70">
                                <div className="text-white/70 text-lg hover:text-white transition-colors duration-300 cursor-pointer" onClick={()=>{scrollToSection("faqs")}}>FAQs</div>
                                <div className="text-white/70 text-lg hover:text-white transition-colors duration-300 cursor-pointer" onClick={()=>{scrollToSection("pricing")}}>Pricing</div>
                                <div className="text-white/70 text-lg hover:text-white transition-colors duration-300 cursor-pointer" onClick={()=>{scrollToSection("testimonials")}}>Testimonials</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="border-t border-white/20 my-16" />

            {/* Bottom */}
            <div className="flex justify-between text-sm text-white/70">
                <p className="text-lg">© 2025 Editor. All rights reserved.</p>
                <p className="text-lg opacity-70">
                    Designed by JJ Gerrish · Development & customization by Pronoy
                </p>
            </div>
        </footer>
    );
};

export default Footer;
