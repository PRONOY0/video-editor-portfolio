import { SocialIcon } from './SocialIcon'
import Button from './Button'
import { easeInOut, motion } from "framer-motion"

const Hero = () => {
    return (
        <div className='w-full flex flex-col justify-center items-center'>
            <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: easeInOut }}
                className="text-4xl xl:text-7xl font-medium leading-tight text-center text-gray-800">
                Short-Form video{" "}
                <span className="inline-flex items-center -space-x-2 align-middle">
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: easeInOut }}
                        className="-rotate-6 z-10">
                        <SocialIcon src="/tiktok.svg" rotate="" />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: easeInOut, delay: 0.5 }}
                        className="rotate-[4deg] z-20">
                        <SocialIcon src="/instagram.svg" rotate="" />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: easeInOut, delay: 0.8 }}
                        className="-rotate-3 z-30">
                        <SocialIcon src="/youtube.svg" rotate="" />
                    </motion.div>
                </span>{" "}
                editing
                <br />
                that skyrockets your views
            </motion.h1>

            <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: easeInOut, delay: 1 }}
                className='w-full  xl:w-3/5 text-center mt-6 text-xl xl:text-2xl -tracking-normal text-gray-600 font-normal'>
                Stand out in the fast-paced world of short-form content. We create high-energy, engaging edits that keep viewers hooked and help you grow your audience.
            </motion.h2>

            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: easeInOut, delay: 1.2 }}
                className='mt-14 flex justify-between items-center gap-8'>
                <Button data='Work With Me' normalBgColor='#de103c' normalTextColor='#fff' hoverColor='#9B0B2A' hoverTextColor='#fff' link="pricing" />
            </motion.div>
        </div>
    )
}

export default Hero
