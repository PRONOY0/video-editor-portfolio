import Image from 'next/image';
import React from 'react'
import { motion } from "framer-motion"

interface projectType {
  id: string;
  clientName: string;
  pfp?: string;
  subtitle: string;
  typeOfClient: string;
  viewsGeneratd: number;
  likes: number;
  totalLikesType: string;
  engagementRate?: number;
  totalViewsType: string;
  link: string;
  marginTop: string;
}

const ProjectCard: React.FC<projectType> =
  ({
    id,
    clientName,
    pfp,
    subtitle,
    typeOfClient,
    viewsGeneratd,
    likes,
    totalViewsType,
    totalLikesType,
    engagementRate,
    marginTop,
    link,
  }) => {
    return (
      <motion.div initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        viewport={{ once: true }} className='w-full max-w-140 h-full' style={{ marginTop: `${marginTop}px` }}>
        <div className='w-full flex flex-col gap-1 h-full'>
          <div className='flex flex-col p-5 bg-white rounded-lg'>
            <div className='flex justify-between items-center'>
              <p className='text-gray-600 font-normal lg:text-lg text-lg'>{id}</p>
              <p className='text-gray-500 font-medium lg:text-lg text-sm'>{typeOfClient} ————</p>
            </div>

            <div className='flex gap-5 px-2 py-6'>
              <Image src={pfp || 'placeholder.svg'} width={48} height={48} alt='client profile pic' className='rounded-full' />

              <p className='text-2xl lg:text-4xl font-medium text-gray-800'>{clientName}</p>
            </div>

            <p className='text-gray-900/60 font-medium text-lg lg:px-2'>{subtitle}</p>
          </div>

          <div className="relative w-full aspect-video rounded-lg overflow-hidden group bg-black">
            <div className="absolute inset-0 z-10 bg-black/30 pointer-events-none group-hover:bg-black/0 transition-colors duration-500" />
            <iframe
              src={link}
              title="YouTube video"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div className='flex flex-col gap-4 bg-white rounded-lg w-full p-5'>
            <div className='flex justify-start'>
              <p className='text-gray-500 text-md text-start w-fit'>——— Results</p>
            </div>

            <div className='flex flex-col md:flex-row justify-evenly items-start gap-5 lg:items-center'>
              <div className='flex flex-col items-start justify-center'>
                <p className='lg:text-2xl xl:text-3xl text-[#232825] font-medium text-xl'>+{viewsGeneratd} {totalViewsType}</p>
                <p className='text-gray-500 lg:text-lg w-fit text-start text-base'>Views</p>
              </div>

              <div className='flex flex-col items-start justify-center'>
                <p className='text-start lg:text-2xl xl:text-3xl text-[#232825] font-medium text-xl'>+{engagementRate}%</p>
                <p className='text-gray-500 lg:text-lg text-base'>Engagement rate</p>
              </div>

              <div className='flex flex-col items-start justify-center'>
                <p className='lg:text-2xl xl:text-3xl text-[#232825] font-medium text-xl'>+{likes}{totalLikesType}</p>
                <p className='text-gray-500 lg:text-lg text-base'>Likes</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

export default ProjectCard
