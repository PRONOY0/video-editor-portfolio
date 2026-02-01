import { SocialIcon } from './SocialIcon'
import Button from './Button'

const Hero = () => {
    return (
        <div className='w-full flex flex-col justify-center items-center'>
            <h1 className="text-4xl xl:text-7xl font-medium leading-tight text-center text-gray-800">
                Short-Form video{" "}
                <span className="inline-flex items-center -space-x-2 align-middle">
                    <div className="-rotate-6 z-10">
                        <SocialIcon src="/tiktok.svg" rotate="" />
                    </div>
                    <div className="rotate-[4deg] z-20">
                        <SocialIcon src="/instagram.svg" rotate="" />
                    </div>
                    <div className="-rotate-3 z-30">
                        <SocialIcon src="/youtube.svg" rotate="" />
                    </div>
                </span>{" "}
                editing
                <br />
                that skyrockets your views
            </h1>

            <h2 className='w-full  xl:w-3/5 text-center mt-6 text-xl xl:text-2xl -tracking-normal text-gray-600 font-normal'>
                Stand out in the fast-paced world of short-form content. We create high-energy, engaging edits that keep viewers hooked and help you grow your audience.
            </h2>

            <div className='mt-14 flex justify-between items-center gap-8'>
                <Button data='Work With Me' normalBgColor='#de103c' normalTextColor='#fff' hoverColor='#9B0B2A' hoverTextColor='#fff' link="pricing" />
            </div>
        </div>
    )
}

export default Hero
