import { testimonials } from '../data/data';
import TestimonialCard from './TestimonialCard';
import { motion } from "framer-motion"

const InfiniteTestimonials = () => {
    // Split testimonials for two rows
    const row1 = testimonials.slice(0, 4);
    const row2 = testimonials.slice(4, 8);

    return (
        <motion.div initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }} className="w-full overflow-hidden py-12">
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
            <motion.div initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}>
                <div className="flex gap-6 animate-scroll-right">
                    {[...row2, ...row2, ...row2].map((testimonial, index) => (
                        <TestimonialCard
                            key={`row2-${index}`}
                            {...testimonial}
                            variant={index % 2 === 0 ? "white" : "beige"}
                        />
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
};

export default InfiniteTestimonials;
