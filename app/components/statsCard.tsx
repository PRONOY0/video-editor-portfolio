'use client';

import { useEffect, useRef, useState } from 'react';
import { IoMdArrowUp } from "react-icons/io";
import { FaClock } from "react-icons/fa6";
import { SiYoutubeshorts } from "react-icons/si";
import { FaTiktok } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import { FaPinterestP } from "react-icons/fa";
import { IoEyeSharp } from "react-icons/io5";
import { RiResetRightLine } from "react-icons/ri";


interface ClientAvatar {
    id: string;
    src: string;
    alt: string;
}

interface StatsCardsProps {
    clientAvatars?: ClientAvatar[];
}

export function StatsCards({ clientAvatars = defaultClientAvatars }: StatsCardsProps) {
    const arrowsRef = useRef<HTMLDivElement>(null);
    const [arrowsVisible, setArrowsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (arrowsRef.current) {
                const rect = arrowsRef.current.getBoundingClientRect();
                const isInView = rect.top < window.innerHeight && rect.bottom > 0;
                setArrowsVisible(isInView);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="w-3/4 flex justify-center mt-24 mb-12" id='benefits'>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 w-full max-w-6xl lg:auto-rows-max">
                {/*//*MOBILE 24-Hour Turnaround Box */}
                <div
                    className="rounded-2xl overflow-hidden h-72 bg-cover bg-center relative group p-5 col-span-2 lg:hidden"
                    style={{
                        backgroundImage: "url('/editing.png')",
                    }}
                >
                    <FaClock className='text-white relative z-30 border-none' />
                    <div className="absolute inset-0 bg-[#232825]/60" />
                    <div className="relative h-full flex flex-col justify-end pb-8">
                        <h3 className="text-4xl font-normal text-white leading-tight text-start">
                            24-Hour<br />
                            Turnaround<br />
                            Available
                        </h3>
                    </div>
                </div>

                {/*//*DESKTOP 24-Hour Turnaround Box */}
                <div
                    className="rounded-2xl overflow-hidden h-72 bg-cover bg-center relative group p-5 hidden lg:block"
                    style={{
                        backgroundImage: "url('/editing.png')",
                    }}
                >
                    <FaClock className='text-white relative z-30 border-none' />
                    <div className="absolute inset-0 bg-[#232825]/60" />
                    <div className="relative h-full flex flex-col justify-end pb-8">
                        <h3 className="text-4xl font-normal text-white leading-tight text-start">
                            24-Hour<br />
                            Turnaround<br />
                            Available
                        </h3>
                    </div>
                </div>

                {/*//!MOBILE 500M+ Views Box */}
                <div
                    ref={arrowsRef}
                    className="rounded-2xl h-72 bg-[#232825] p-8 flex flex-col items-center justify-center relative overflow-hidden lg:hidden col-span-2"
                >
                    <div className="text-center">
                        <h2 className="text-6xl font-medium text-white mb-2">500M+</h2>
                        <p className="text-white/90 mb-8 text-lg tracking-tight">Views Generated</p>
                    </div>

                    {/* Reveal on scroll arrows */}
                    <div
                        className={`absolute bottom-0 left-0 right-0 flex justify-center gap-1 transition-all duration-500 ${arrowsVisible
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 translate-y-4'
                            }`}
                    >
                        {[...Array(16)].map((_, i) => (
                            <span key={i} className="text-teal-400 text-lg">
                                <IoMdArrowUp className='text-2xl font-thin opacity-15' />
                                <IoMdArrowUp className='text-2xl font-thin opacity-35' />
                                <IoMdArrowUp className='text-2xl font-thin opacity-55' />
                                <IoMdArrowUp className='text-2xl font-thin' />
                            </span>
                        ))}
                    </div>
                </div>

                {/*//!DESKTOP 500M+ Views Box */}
                <div
                    ref={arrowsRef}
                    className="rounded-2xl h-72 bg-[#232825] p-8 lg:flex flex-col items-center justify-center relative overflow-hidden hidden"
                >
                    <div className="text-center">
                        <h2 className="text-6xl font-medium text-white mb-2">500M+</h2>
                        <p className="text-white/90 mb-8 text-lg tracking-tight">Views Generated</p>
                    </div>

                    {/* Reveal on scroll arrows */}
                    <div
                        className={`absolute bottom-0 left-0 right-0 flex justify-center gap-1 transition-all duration-500 ${arrowsVisible
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 translate-y-4'
                            }`}
                    >
                        {[...Array(16)].map((_, i) => (
                            <span key={i} className="text-teal-400 text-lg">
                                <IoMdArrowUp className='text-2xl font-thin opacity-15' />
                                <IoMdArrowUp className='text-2xl font-thin opacity-35' />
                                <IoMdArrowUp className='text-2xl font-thin opacity-55' />
                                <IoMdArrowUp className='text-2xl font-thin' />
                            </span>
                        ))}
                    </div>
                </div>

                {/* //*DESKTOP Trusted by 100+ Creators Box */}
                <div className="rounded-2xl h-auto bg-[#232825] p-8 lg:flex flex-col items-center justify-between overflow-hidden row-span-2 hidden">
                    {/* Avatar Carousels - TOP */}
                    <div className="w-full mb-8 space-y-4">
                        <style>{`
              @keyframes carousel-left-to-right {
                0% { transform: translateX(-100%); }
                100% { transform: translateX(0); }
              }
              @keyframes carousel-right-to-left {
                0% { transform: translateX(0); }
                100% { transform: translateX(-100%); }
              }
              .carousel-ltr {
                animation: carousel-left-to-right 30s linear infinite;
              }
              .carousel-rtl {
                animation: carousel-right-to-left 30s linear infinite;
              }
              .carousel-container:hover > div {
                animation-play-state: paused;
              }
              .carousel-wrapper {
                position: relative;
                margin-top: 24px;
                overflow: hidden;
                background: rgb(35, 40, 37);
              }
              .carousel-wrapper::before {
              content: '';
              position: absolute;
              left: 0;
              top: 0;
              bottom: 0;
              width: 20%;
              background: linear-gradient(to right, rgb(35, 40, 37) 0%, rgb(35, 40, 37) 25%, rgba(35, 40, 37, 0) 100%);
              z-index: 10;
              pointer-events: none;
              }
              .carousel-wrapper::after {
              content: '';
              position: absolute;
              right: 0;
              top: 0;
              bottom: 0;
              width: 20%;
              background: linear-gradient(to left, rgb(35, 40, 37) 0%, rgb(35, 40, 37) 25%, rgba(35, 40, 37, 0) 100%);
              z-index: 10;
              pointer-events: none;
              }
            `}</style>

                        {/* Row 1: Left to Right */}
                        <div className="carousel-wrapper">
                            <div className="overflow-hidden">
                                <div className="flex carousel-ltr gap-3">
                                    {[...Array(2)].map((_, setIdx) =>
                                        clientAvatars.map((avatar, idx) => (
                                            <div
                                                key={`ltr-${setIdx}-${idx}`}
                                                className="shrink-0 w-10 h-10"
                                            >
                                                <img
                                                    src={avatar.src || "/placeholder.svg"}
                                                    alt={avatar.alt}
                                                    className="w-full h-full rounded-full object-cover border border-slate-500"
                                                />
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Row 2: Right to Left */}
                        <div className="carousel-wrapper">
                            <div className="overflow-hidden">
                                <div className="flex carousel-rtl gap-3">
                                    {[...Array(2)].map((_, setIdx) =>
                                        clientAvatars.map((avatar, idx) => (
                                            <div
                                                key={`rtl-${setIdx}-${idx}`}
                                                className="shrink-0 w-10 h-10"
                                            >
                                                <img
                                                    src={avatar.src || "/placeholder.svg"}
                                                    alt={avatar.alt}
                                                    className="w-full h-full rounded-full object-cover border border-slate-500"
                                                />
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Row 3: Left to Right */}
                        <div className="carousel-wrapper">
                            <div className="overflow-hidden">
                                <div className="flex carousel-ltr gap-3">
                                    {[...Array(2)].map((_, setIdx) =>
                                        clientAvatars.map((avatar, idx) => (
                                            <div
                                                key={`ltr2-${setIdx}-${idx}`}
                                                className="shrink-0 w-10 h-10"
                                            >
                                                <img
                                                    src={avatar.src || "/placeholder.svg"}
                                                    alt={avatar.alt}
                                                    className="w-full h-full rounded-full object-cover border border-slate-500"
                                                />
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/*//! Text Content - Trusted by Clients */}
                    <div className="text-start w-full pb-5 pl-4">
                        <div className="flex justify-start gap-1 mb-3">
                            {[...Array(5)].map((_, i) => (
                                <span key={i} className="text-md text-white">
                                    ★
                                </span>
                            ))}
                        </div>
                        <h3 className="text-3xl font-medium text-white mb-4">Trusted by<br />100+ Creators</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            From rising influencers to established brands, we&apos;ve helped over 100 content creators grow their platforms.
                        </p>
                    </div>
                </div>

                {/* //*MOBILE Trusted by 100+ Creators Box */}
                <div className="rounded-2xl h-auto bg-[#232825] p-8 flex flex-col items-center justify-between overflow-hidden row-span-2 lg:hidden col-span-2">
                    {/* Avatar Carousels - TOP */}
                    <div className="w-full mb-8 space-y-4">
                        <style>{`
              @keyframes carousel-left-to-right {
                0% { transform: translateX(-100%); }
                100% { transform: translateX(0); }
              }
              @keyframes carousel-right-to-left {
                0% { transform: translateX(0); }
                100% { transform: translateX(-100%); }
              }
              .carousel-ltr {
                animation: carousel-left-to-right 30s linear infinite;
              }
              .carousel-rtl {
                animation: carousel-right-to-left 30s linear infinite;
              }
              .carousel-container:hover > div {
                animation-play-state: paused;
              }
              .carousel-wrapper {
                position: relative;
                margin-top: 24px;
                overflow: hidden;
                background: rgb(35, 40, 37);
              }
              .carousel-wrapper::before {
              content: '';
              position: absolute;
              left: 0;
              top: 0;
              bottom: 0;
              width: 20%;
              background: linear-gradient(to right, rgb(35, 40, 37) 0%, rgb(35, 40, 37) 25%, rgba(35, 40, 37, 0) 100%);
              z-index: 10;
              pointer-events: none;
              }
              .carousel-wrapper::after {
              content: '';
              position: absolute;
              right: 0;
              top: 0;
              bottom: 0;
              width: 20%;
              background: linear-gradient(to left, rgb(35, 40, 37) 0%, rgb(35, 40, 37) 25%, rgba(35, 40, 37, 0) 100%);
              z-index: 10;
              pointer-events: none;
              }
            `}</style>

                        {/* Row 1: Left to Right */}
                        <div className="carousel-wrapper">
                            <div className="overflow-hidden">
                                <div className="flex carousel-ltr gap-3">
                                    {[...Array(2)].map((_, setIdx) =>
                                        clientAvatars.map((avatar, idx) => (
                                            <div
                                                key={`ltr-${setIdx}-${idx}`}
                                                className="shrink-0 w-10 h-10"
                                            >
                                                <img
                                                    src={avatar.src || "/placeholder.svg"}
                                                    alt={avatar.alt}
                                                    className="w-full h-full rounded-full object-cover border border-slate-500"
                                                />
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Row 2: Right to Left */}
                        <div className="carousel-wrapper">
                            <div className="overflow-hidden">
                                <div className="flex carousel-rtl gap-3">
                                    {[...Array(2)].map((_, setIdx) =>
                                        clientAvatars.map((avatar, idx) => (
                                            <div
                                                key={`rtl-${setIdx}-${idx}`}
                                                className="shrink-0 w-10 h-10"
                                            >
                                                <img
                                                    src={avatar.src || "/placeholder.svg"}
                                                    alt={avatar.alt}
                                                    className="w-full h-full rounded-full object-cover border border-slate-500"
                                                />
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Row 3: Left to Right */}
                        <div className="carousel-wrapper">
                            <div className="overflow-hidden">
                                <div className="flex carousel-ltr gap-3">
                                    {[...Array(2)].map((_, setIdx) =>
                                        clientAvatars.map((avatar, idx) => (
                                            <div
                                                key={`ltr2-${setIdx}-${idx}`}
                                                className="shrink-0 w-10 h-10"
                                            >
                                                <img
                                                    src={avatar.src || "/placeholder.svg"}
                                                    alt={avatar.alt}
                                                    className="w-full h-full rounded-full object-cover border border-slate-500"
                                                />
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/*//! Text Content - Trusted by Clients */}
                    <div className="text-start w-full pb-5 pl-4">
                        <div className="flex justify-start gap-1 mb-3">
                            {[...Array(5)].map((_, i) => (
                                <span key={i} className="text-md text-white">
                                    ★
                                </span>
                            ))}
                        </div>
                        <h3 className="text-3xl font-medium text-white mb-4">Trusted by<br />100+ Creators</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            From rising influencers to established brands, we&apos;ve helped over 100 content creators grow their platforms.
                        </p>
                    </div>
                </div>

                {/* //* Perfectly Formatted Box */}
                <div className="col-span-2 rounded-2xl h-72 bg-[#232825] p-8 flex items-center justify-between">
                    <div className="flex-1 pr-8">
                        <h3 className="text-3xl font-medium text-white mb-4">
                            Perfectly Formatted<br />
                            for Every Platform
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Every edit is optimized for TikTok, Instagram Reels,<br />
                            and YouTube to ensure maximum visibility.
                        </p>
                    </div>

                    <div className="icon-marquee">
                        <div className="icon-track grid grid-cols-2 gap-3">
                            {[1, 2].map((loop) =>
                                [
                                    { icon: <FaTiktok />, id: `${loop}-1` },
                                    { icon: <SiYoutubeshorts />, id: `${loop}-2` },
                                    { icon: <FaPinterestP />, id: `${loop}-3` },
                                    { icon: <FaYoutube />, id: `${loop}-4` },
                                    { icon: <FaInstagram />, id: `${loop}-5` },
                                ].map((item) => (
                                    <div
                                        key={item.id}
                                        className="w-16 h-16 rounded-lg bg-white flex items-center justify-center text-2xl shadow-lg"
                                    >
                                        {item.icon}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>


                </div>

                {/* //!MOBILE ROW 3, COL 1: 85% Retention Box */}
                <div className="rounded-2xl h-72 bg-[#232825] p-8 flex flex-col items-center justify-center col-span-2 lg:hidden">
                    <div className="text-center">
                        <div className="flex justify-center mb-4 text-4xl">
                            <IoEyeSharp className='text-white text-xl' />
                        </div>
                        <h2 className="text-6xl font-medium text-white mb-2">85%</h2>
                        <p className="text-gray-300/70 text-lg leading-relaxed tracking-tight">
                            Average Audience<br />
                            Retention Rate
                        </p>
                    </div>
                </div>

                {/* //!DESKTOP ROW 3, COL 1: 85% Retention Box */}
                <div className="rounded-2xl h-72 bg-[#232825] p-8 lg:flex flex-col items-center justify-center hidden">
                    <div className="text-center">
                        <div className="flex justify-center mb-4 text-4xl">
                            <IoEyeSharp className='text-white text-xl' />
                        </div>
                        <h2 className="text-6xl font-medium text-white mb-2">85%</h2>
                        <p className="text-gray-300/70 text-lg leading-relaxed tracking-tight">
                            Average Audience<br />
                            Retention Rate
                        </p>
                    </div>
                </div>

                {/* //* ROW 3, COL 2-3: Unlimited Revisions Box (spans 2 cols) */}
                <div
                    className="col-span-2 rounded-2xl h-72 bg-cover bg-center relative group overflow-hidden"
                    style={{
                        backgroundImage:
                            'url(https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop)',
                    }}
                >
                    <div className="absolute inset-0 bg-[#232825]/80" />
                    <div className="relative h-full flex flex-col items-start justify-center p-8 text-start w-full">
                        <div className="text-4xl mb-4">
                            <RiResetRightLine className='text-white text-lg' />
                        </div>
                        <h3 className="text-4xl font-medium text-white mb-3 text-start w-fit">Unlimited Revisions</h3>
                        <p className="text-gray-300/70 text-md leading-relaxed text-start w-3/4">
                            We fine-tune your edit until it&apos;s 100% <br /> perfect—no extra fees, no hassle.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Default client avatars - replace with your actual client data
const defaultClientAvatars: ClientAvatar[] = [
    {
        id: '1',
        src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces',
        alt: 'Client 1',
    },
    {
        id: '2',
        src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces',
        alt: 'Client 2',
    },
    {
        id: '3',
        src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=faces',
        alt: 'Client 3',
    },
    {
        id: '4',
        src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces',
        alt: 'Client 4',
    },
    {
        id: '5',
        src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces',
        alt: 'Client 5',
    },
    {
        id: '6',
        src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces',
        alt: 'Client 6',
    },
];


//! #232825