'use client'

import { Play } from 'lucide-react'
import Image from 'next/image'
import Button from './Button'

export default function LastBox() {
  const images = [
    { src: '/mkbhd.png', alt: 'Turquoise water and bridge', span: 'col-span-1 row-span-1' },
    { src: '/ksi.png', alt: 'Woman taking selfie', span: 'col-span-1 row-span-3', hasPlay: true },
    { src: '/imangadzhi.png', alt: 'Modern storefront', span: 'col-span-1 row-span-1', hasPlay: true },
    { src: '/editing1.png', alt: 'Mountain landscape', span: 'col-span-1 row-span-1' },
  ]

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 w-full">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl bg-white p-8 sm:p-12 lg:p-16">
          <div className="grid gap-12 xl:grid-cols-2 lg:items-center">
            {/* Left Content */}
            <div className="flex flex-col justify-center">
              <h1 className="text-4xl font-medium tracking-tight text-gray-800 sm:text-5xl lg:text-7xl text-start">
                Ready to 10x your video views?
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-500 font-medium">
                Let&apos;s turn your content into scroll-stopping videos that grow your audience and boost your engagement. Book a call and let&apos;s bring your vision to life.
              </p>
              <div className='mt-10'>
                <Button
                  data="Book a call"
                  normalBgColor='#de103c'
                  normalTextColor='#fff'
                  hoverColor='#9B0B2A'
                  hoverTextColor='#fff'
                  link='pricing'
                />
              </div>
            </div>

            {/* Right Image Grid */}
            <div className="hidden xl:grid grid-cols-2 gap-4 auto-rows-[200px]">
              {images.map((image, index) => (
                <div
                  key={index}
                  className={`relative overflow-hidden rounded-2xl ${image.span} group`}
                >
                  <Image
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    fill
                    className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {image.hasPlay && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-red-600">
                        <Play size={24} fill="currentColor" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
