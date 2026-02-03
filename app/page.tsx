"use client";
import Hero from "./components/Hero";
import HeroVideo from "./components/HeroVideo";
import Navbar from "./components/navbar";
import WorkNonCtaBtn from "./components/workNonCtaBtn";
import { SiYoutubeshorts } from "react-icons/si";
import { FaTiktok } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import { MdOutlineSlowMotionVideo } from "react-icons/md";
import { IoIosChatboxes } from "react-icons/io";
import { StatsCards } from "./components/statsCard";
import ProjectCard from "./components/ProjectCard";
import { Services } from "./components/services";
import { servicesData } from "./data/data";
import InfiniteTestimonials from "./components/InfiniteTestimonials";
import LastBox from "./components/LastBox";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";
import { easeInOut, motion } from "framer-motion"

export default function Home() {
  return (
    <div className="flex items-start justify-center bg-[#efeeea] font-sans min-h-screen">
      <main className="flex flex-col w-full items-center justify-center">
        <Navbar />

        {/* //! CTA BUTTON */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-3/4 flex justify-center md:pr-16 lg:pr-16 mt-24 mb-6">
          <WorkNonCtaBtn data="Available for work" bgC="#e6e4df" />
        </motion.div>

        {/* //* HERO */}
        <div className="w-3/4 flex justify-center" id="hero">
          <Hero />
        </div>

        {/* //! HIGHLIGHTED REELS / */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easeInOut, delay: 0.5 }}
          className="w-3/4 flex justify-center mt-24 mb-12">
          <HeroVideo />
        </motion.div>

        {/* //* SERVICES */}
        <div className="w-3/4 flex flex-col justify-between mt-24 mb-12" id="services">
          <div className="flex justify-between w-full">
            {/* //! For mobile it's hidden */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="hidden lg:block w-[25%] text-start text-lg font-medium text-gray-600">—— Services</motion.p>
            <motion.p
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              viewport={{ once: true }}
              className="hidden lg:block w-[60%] text-6xl text-start font-medium text-gray-800">What we can <br /> do for you</motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
              className="hidden lg:block w-[15%] text-lg font-medium text-gray-500 text-end">(02)</motion.p>


            {/* //! For desktop it's hidden 1024px*/}
            <div className="flex flex-col lg:hidden w-full">
              <div className="flex justify-between mb-8">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }} className="text-md lg:w-[25%] text-start lg:text-lg font-medium text-gray-600">—— Services</motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }} className="lg:w-[15%] lg:text-lg font-medium text-gray-500 text-end">(02)</motion.p>
              </div>
              <motion.p
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }} className="lg:w-[60%] text-5xl lg:text-6xl text-start font-medium text-gray-800">What we can <br /> do for you</motion.p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 grid-rows-2 w-full mt-24">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              viewport={{ once: true }}
              className="bg-white col-span-3 flex flex-col justify-evenly p-4 rounded-xl h-fit lg:h-auto">
              <p className="font-medium text-lg text-gray-900/60">01</p>

              <div className="w-full flex flex-col gap-10 p-5">
                <p className="text-3xl lg:text-5xl font-normal text-gray-800">Short-form editing</p>

                <p className="text-lg lg:text-2xl w-full lg:w-3/4 tracking-normal text-gray-600">
                  High-impact edits crafted for TikTok, Reels, and Shorts. Designed to capture attention fast, boost retention, and drive real audience growth.
                </p>

                <div className="relative flex justify-end items-center w-full pt-20">
                  <SiYoutubeshorts className="absolute z-40 w-12 text-2xl bg-gray-300 h-12 p-2 rounded-full border-4 border-white" />
                  <FaInstagram className="absolute z-30 w-12 text-2xl mr-7 bg-gray-300 h-12 p-2 rounded-full border-4 border-white" />
                  <FaTiktok className="absolute z-20 w-12 text-2xl mr-14 bg-gray-300 h-12 p-2 rounded-full border-4 border-white" />
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              viewport={{ once: true }} className="bg-white col-span-3 lg:col-span-2 flex flex-col gap-10 p-4 rounded-xl h-fit lg:h-auto">
              <p className="font-medium text-lg text-gray-900/60">02</p>

              <div className="w-full flex flex-col gap-10 p-5">
                <p className="text-3xl lg:text-5xl font-normal text-gray-800">Brand-Driven Motion Design</p>

                <p className="text-lg lg:text-[22px] w-full lg:w-[85%] tracking-normal text-gray-600">
                  Elevate your videos with custom graphics and animations that reflect your brand identity and keep your content looking pro.
                </p>

                <div className="relative flex justify-end items-center w-full pt-12">
                  <MdOutlineSlowMotionVideo className="absolute z-40 w-12 text-2xl bg-gray-300 h-12 p-2 rounded-full border-4 border-white" />
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              viewport={{ once: true }} className="bg-white col-span-3 lg:col-span-2 flex flex-col gap-10 p-4 rounded-xl h-fit lg:h-auto">
              <p className="font-medium text-lg text-gray-900/60">03</p>

              <div className="w-full flex flex-col gap-10 p-5">
                <p className="text-3xl lg:text-5xl font-normal text-gray-800">Content Strategy & Guidance</p>

                <p className="text-lg lg:text-[22px] w-full lg:w-[80%] tracking-normal text-gray-600">
                  We help you plan smarter with proven strategies for hooks, pacing, and posting—so your content performs better every time.
                </p>

                <div className="relative flex justify-end items-center w-full pt-12">
                  <IoIosChatboxes className="absolute z-40 w-12 text-2xl bg-gray-300 h-12 p-2 rounded-full border-4 border-white" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              viewport={{ once: true }}
              className="bg-white col-span-3 lg:col-span-3 flex flex-col justify-evenly p-4 rounded-xl h-fit lg:h-auto">
              <p className="font-medium text-lg text-gray-900/60">04</p>

              <div className="w-full flex flex-col gap-10 p-5">
                <p className="text-3xl lg:text-5xl font-normal text-gray-800">Long-form editing</p>

                <p className="text-lg lg:text-2xl w-full lg:w-3/4 tracking-normal text-gray-600">
                  Professional edits for YouTube, podcasts, and more. From pacing to polish, we make long-form content engaging from the first second to the last.
                </p>

                <div className="relative flex justify-end items-center w-full pt-20">
                  <FaYoutube className="absolute z-40 w-12 text-2xl bg-gray-300 h-12 p-2 rounded-full border-4 border-white" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <StatsCards />

        {/* //! PROJECTS */}
        <div className="w-3/4 flex flex-col justify-between mt-24 mb-12" id="projects">
          {/* //! FOR DESKTOP HEADING */}
          <div className="lg:flex justify-between w-full hidden">
            <motion.p initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }} className="w-[25%] text-start text-lg font-medium text-gray-600">
              —— Projects
            </motion.p>

            <motion.p initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              viewport={{ once: true }} className="w-[60%] text-6xl text-start font-medium text-gray-800">
              Some of our <br /> best work
            </motion.p>

            <motion.p initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              viewport={{ once: true }} className="w-[15%] text-lg font-medium text-gray-500 text-end">(03)</motion.p>
          </div>

          {/* //! FOR MOBILE HEADING */}
          <div className="flex flex-col justify-between w-full lg:hidden">
            <div className="flex">
              <motion.p initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                viewport={{ once: true }} className="w-full lg:w-[25%] text-start text-lg font-medium text-gray-600">
                —— Projects
              </motion.p>
              <motion.p initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                viewport={{ once: true }} className="w-full lg:w-[15%] text-lg font-medium text-gray-500 text-end">(03)</motion.p>
            </div>
            <motion.p initial={{ opacity: 0, y: -15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              viewport={{ once: true }} className="w-full lg:w-[60%] text-5xl lg:text-6xl text-start font-medium text-gray-800 mt-6">
              Some of our <br /> best work
            </motion.p>
          </div>

          <div className="my-24 h-full flex flex-col gap-32">
            <div className="flex flex-col lg:flex-row w-full lg:justify-around lg:gap-8">
              <ProjectCard
                id="01"
                clientName="Mr Beast"
                pfp="/mrbeast.jpg"
                typeOfClient="Creator"
                subtitle="Long-form YouTube editing optimized for audience retention"
                viewsGeneratd={345}
                totalViewsType="M"
                engagementRate={89}
                likes={8.1}
                totalLikesType="M"
                link="https://www.youtube.com/embed/0BjlBnfHcHM"
                marginTop="0"
              />

              <ProjectCard
                id="02"
                clientName="Kai Cenat"
                pfp="/kaicenat.png"
                typeOfClient="Online Streamer"
                subtitle="Short-form highlight edits for viral livestream moments"
                viewsGeneratd={3.4}
                totalViewsType="M"
                engagementRate={55}
                likes={144}
                totalLikesType="K"
                link="https://www.youtube.com/embed/LEro41lTTvI"
                marginTop="96"
              />
            </div>

            <div className="flex flex-col lg:flex-row w-full lg:justify-around lg:gap-8">
              <ProjectCard
                id="03"
                clientName="Iman Gadzhi"
                pfp="/imangadzhi.png"
                typeOfClient="Entrepreneurship Creator"
                subtitle="Results-oriented editing for high-value business content"
                viewsGeneratd={191}
                totalViewsType="K"
                engagementRate={61}
                likes={7.1}
                totalLikesType="K"
                link="https://www.youtube.com/embed/HXgbEMBhRx0"
                marginTop="-44"
              />

              <ProjectCard
                id="04"
                clientName="Warikoo"
                pfp="/warikoo.png"
                typeOfClient="Entrepreneur & Mentor"
                subtitle="Clips & edits of business insights for social media"
                viewsGeneratd={795}
                totalViewsType="K"
                engagementRate={42}
                likes={16}
                totalLikesType="K"
                link="https://www.youtube.com/embed/FeYZBbMBgmY"
                marginTop="52"
              />
            </div>
          </div>
        </div>

        {/* //! FAQs */}
        <motion.div initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          viewport={{ once: true }} className="w-full flex flex-col justify-between mt-24 mb-12" id="faqs">
          <FAQSection />
        </motion.div>

        {/* //* PRICING */}
        <div className="w-3/4 flex flex-col justify-between mt-24 mb-12" id="pricing">
          {/* //! For Desktop */}
          <div className="hidden lg:flex justify-between w-full">
            <motion.p initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }} className="w-[25%] text-start text-lg font-medium text-gray-600">—— Pricing</motion.p>
            <motion.p initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              viewport={{ once: true }} className="w-[60%] text-6xl text-start font-medium text-gray-800">Choose the best <br /> package for you</motion.p>
            <motion.p initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }} className="w-[15%] text-lg font-medium text-gray-500 text-end">(04)</motion.p>
          </div>

          {/* //! For Mobile */}
          <div className="flex flex-col justify-between w-full lg:hidden">
            <div className="flex justify-between">
              <motion.p initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                viewport={{ once: true }} className="lg:w-[25%] text-start text-lg font-medium text-gray-600">—— Pricing</motion.p>
              <motion.p initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                viewport={{ once: true }} className="lg:w-[15%] text-lg font-medium text-gray-500 text-end">(04)</motion.p>
            </div>
            <motion.p initial={{ opacity: 0, y: -15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              viewport={{ once: true }} className="lg:w-[60%] text-4xl lg:text-6xl text-start font-medium text-gray-800 mt-10">Choose the best <br /> package for you</motion.p>
          </div>

          <div className="mt-24">
            <Services services={servicesData} />
          </div>
        </div>

        {/* //! TESTIMONIALS */}
        <div className="w-3/4 flex flex-col justify-between mt-24 mb-12" id="testimonials">

          {/* //! DESKTOP */}
          <div className="lg:flex justify-between w-full hidden">
            <motion.p initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }} className="w-[25%] text-start text-lg font-medium text-gray-600">——
              Testimonials</motion.p>
            <motion.p initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              viewport={{ once: true }} className="w-[60%] text-6xl text-start font-medium text-gray-800">
              Hear from those <br /> who trust us</motion.p>
            <motion.p initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }} className="w-[15%] text-lg font-medium text-gray-500 text-end">(07)</motion.p>
          </div>

          {/* //! MOBILE */}
          <div className="flex flex-col justify-between w-full lg:hidden">
            <div className="flex flex-col justify-between">
              <div className="flex justify-between">
                <motion.p initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }} className="lg:w-[25%] text-start text-lg font-medium text-gray-600">——
                  Testimonials
                </motion.p>

                <motion.p initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }} className="lg:w-[15%] text-lg font-medium text-gray-500 text-end">
                  (07)
                </motion.p>
              </div>

              <motion.p initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }} className="lg:w-[60%] text-4xl lg:text-6xl text-start font-medium text-gray-800 mt-10">
                Hear from those <br /> who trust us</motion.p>
            </div>
          </div>
        </div>

        <InfiniteTestimonials />

        <motion.div initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }} className="w-3/4 flex flex-col justify-between mt-24 mb-12">
          <LastBox />
        </motion.div>

        <motion.div initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full bg-[#232825] flex justify-center md:h-[80svh] lg:h-[80svh] xl:h-auto ">
          <Footer />
        </motion.div>
      </main>
    </div>
  );
}
