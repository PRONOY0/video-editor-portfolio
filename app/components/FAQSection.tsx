"use client";
import { faqData } from "../data/data";
import FAQItem from "./FAQItems";

const FAQSection = () => {
    return (
        <section className="bg-[#232825] min-h-screen">
            <div className="w-full mx-auto flex flex-col items-center">
                <div className="w-1/2 lg:block hidden">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-12 pt-24">
                        <span className="text-white/90 text-lg tracking-wide font-medium">
                            —— FAQs
                        </span>

                        <h2 className="text-white text-4xl md:text-5xl lg:text-5xl xl:text-7xl text-center mb-16 leading-tight tracking-tight">
                            Answering your
                            <br />
                            questions
                        </h2>

                        <span className="text-white/80 text-lg font-medium">
                            ({String(faqData.length).padStart(2, "0")})
                        </span>
                    </div>
                </div>

                <div className="w-full lg:hidden block">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-12 pt-24 px-10 w-full">
                        <span className="text-white/90 text-lg tracking-wide font-medium">
                            —— FAQs
                        </span>

                        <span className="text-white/80 text-lg font-medium">
                            ({String(faqData.length).padStart(2, "0")})
                        </span>
                    </div>

                    <h2 className="text-white text-4xl md:text-5xl lg:text-7xl lg:text-center mb-16 leading-tight tracking-tight text-start pl-10">
                        Answering your
                        <br />
                        questions
                    </h2>
                </div>

                {/* FAQ Items */}
                <div className="border-b border-white/20 flex flex-col">
                    {faqData.map((faq) => (
                        <FAQItem
                            key={faq.number}
                            number={faq.number}
                            question={faq.question}
                            answer={faq.answer}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;