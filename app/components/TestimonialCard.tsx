import { GoStarFill } from "react-icons/go";

interface TestimonialCardProps {
  name: string;
  comment: string;
  stars: number;
  profileImage: string;
  subscribers: string;
  variant?: "white" | "beige";
}

const TestimonialCard = ({
  name,
  comment,
  stars,
  profileImage,
  subscribers,
  variant = "white",
}: TestimonialCardProps) => {
  return (
    <div
      className={`shrink-0 w-[320px] md:w-95 p-6 rounded-md shadow-testimonial py-12 ${variant === "white" ? "bg-white" : "bg-[#d6d4ce]"
        }`}
    >
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <GoStarFill
            key={index}
            size={18}
            className={
              index < stars
                ? "fill-testimonial-star text-testimonial-star"
                : "text-gray-300"
            }
          />
        ))}
      </div>

      {/* Comment */}
      <p className="text-testimonial-text text-[15px] leading-relaxed mb-6 line-clamp-4">
        &quot;{comment}&quot;
      </p>

      {/* Profile Section */}
      <div className="flex items-center gap-3">
        <img
          src={profileImage}
          alt={name}
          className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
        />
        <div>
          <h4 className="font-semibold text-testimonial-name text-[15px]">
            {name}
          </h4>
          <p className="text-testimonial-subscribers text-sm">
            {subscribers} subscribers
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;