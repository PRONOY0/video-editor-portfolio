import { useState } from "react";
import { Plus, X } from "lucide-react";

interface FAQItemProps {
    number: string;
    question: string;
    answer: string;
}

const FAQItem = ({ number, question, answer }: FAQItemProps) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-t border-white/20">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:w-3/6 py-8 flex items-start mx-auto gap-8 group px-8"
            >
                <span className="text-white/80 text-lg font-normal min-w-8">
                    {number}
                </span>

                <div className="flex-col">
                    <h3 className="text-white text-base lg:text-2xl font-medium pr-8 lg:w-fit pl-10 text-start">
                        {question}
                    </h3>

                    <div
                        className={`grid transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
    ${isOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"}`}
                    >
                        <div className="overflow-hidden">
                            <p className="text-white/70 lg:text-xl leading-relaxed text-start pl-10 text-[15px]">
                                {answer}
                            </p>
                        </div>
                    </div>
                </div>

                <span className="text-white mt-1 transition-transform duration-500">
                    {isOpen ? (
                        <X className="w-5 h-5" strokeWidth={1.5} />
                    ) : (
                        <Plus className="w-5 h-5" strokeWidth={1.5} />
                    )}
                </span>
            </button>
        </div>
    );
};

export default FAQItem;
