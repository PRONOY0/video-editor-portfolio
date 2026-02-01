"use client";
import Button from './Button';
import scrollToSection from '@/utils/scrollToSection';

const Navbar = () => {

  return (
    <div className='w-3/4 flex justify-evenly items-center p-10 hidden'>
      <a href='' className='text-[#232825] font-medium text-5xl'>Editor</a>

      <div className='flex gap-8 w-fit'>
        <span onClick={() => scrollToSection("services")} className='w-fit h-fit text-xl text-[#232825] cursor-pointer hover:-translate-y-2 hover:scale-105 transition-transform duration-300'>Services</span>
        <span onClick={() => scrollToSection("benefits")} className='w-fit h-fit text-xl text-[#232825] cursor-pointer hover:-translate-y-2 hover:scale-105 transition-transform duration-300'>Benefits</span>
        <span onClick={() => scrollToSection("projects")} className='w-fit h-fit text-xl text-[#232825] cursor-pointer hover:-translate-y-2 hover:scale-105 transition-transform duration-300'>Projects</span>
        <span onClick={() => scrollToSection("pricing")} className='w-fit h-fit text-xl text-[#232825] cursor-pointer hover:-translate-y-2 hover:scale-105 transition-transform duration-300'>Pricing</span>
      </div>

      <Button
        link='pricing'
        data="Choose your plan"
        hoverColor="#232825"
        hoverTextColor="#fff"
        normalBgColor="#d9d8d4"
        normalTextColor="#000"
      />
    </div>
  )
}

export default Navbar