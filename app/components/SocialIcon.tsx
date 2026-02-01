import Image from "next/image";

export const SocialIcon = ({ src, rotate }: { src: string; rotate: string }) => (
    <div
        className={`w-16 h-16 bg-white border border-black/10 rounded-xl shadow-sm flex items-center justify-center ${rotate}`}
    >
        <Image src={src} width={36} height={36} alt="" className="w-12 h-12 rounded-2xl" />
    </div>
)
