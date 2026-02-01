"use client"
import { IoArrowBackCircleOutline } from "react-icons/io5"
import scrollToSection from "@/utils/scrollToSection";

interface ButtonProps {
    data: string;
    hoverColor: string;
    hoverTextColor: string;
    normalBgColor: string;
    normalTextColor: string;
    link: string;
}

const Button: React.FC<ButtonProps> = ({ data, hoverColor, hoverTextColor, normalBgColor, normalTextColor, link }) => {
    return (
        <div
            style={{
                backgroundColor: normalBgColor,
                color: normalTextColor,
            }}
            className="w-fit flex items-center py-5 px-8 rounded-full cursor-pointer gap-4 transition-colors duration-500 group"
            onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.backgroundColor = hoverColor;
                (e.currentTarget as HTMLDivElement).style.color = hoverTextColor;
            }}
            onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.backgroundColor = normalBgColor;
                (e.currentTarget as HTMLDivElement).style.color = normalTextColor;
            }}
            onClick={()=>{scrollToSection(link)}}
        >
            <p className="text-lg font-medium w-fit">{data}</p>
            <IoArrowBackCircleOutline className="text-3xl rotate-135 transition-transform duration-500 group-hover:rotate-180" />
        </div>
    )
}

export default Button
