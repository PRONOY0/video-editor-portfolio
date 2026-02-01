import { testimonials } from '../data/data';
import TestimonialCard from './TestimonialCard';

const InfiniteTestimonials = () => {
    // Split testimonials for two rows
    const row1 = testimonials.slice(0, 4);
    const row2 = testimonials.slice(4, 8);

    return (
        <div className="w-full overflow-hidden py-12">
            {/* Row 1 - Right to Left */}
            <div className="mb-6">
                <div className="flex gap-6 animate-scroll-left">
                    {[...row1, ...row1, ...row1].map((testimonial, index) => (
                        <TestimonialCard
                            key={`row1-${index}`}
                            {...testimonial}
                            variant={index % 2 === 0 ? "white" : "beige"}
                        />
                    ))}
                </div>
            </div>

            {/* Row 2 - Left to Right */}
            <div>
                <div className="flex gap-6 animate-scroll-right">
                    {[...row2, ...row2, ...row2].map((testimonial, index) => (
                        <TestimonialCard
                            key={`row2-${index}`}
                            {...testimonial}
                            variant={index % 2 === 0 ? "white" : "beige"}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default InfiniteTestimonials;
