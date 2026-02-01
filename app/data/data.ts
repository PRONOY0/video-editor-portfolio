export interface Service {
  id: string;
  title: string;
  description?: string;
  price?: string;
  pricePrefix?: string;
  availability?: string;
  buttonText: string;
  features?: string[];
  variant?: "light" | "dark";
}

export const totalClients: number = 40;
export const topSixProjectVideos: string[] = [
  "https://www.youtube.com/shorts/OUOymUYS3nQ",
  "https://www.youtube.com/shorts/447GjxFci1w",
  "https://www.youtube.com/shorts/pmlqxweV7e4",
  "https://www.youtube.com/shorts/58T5nl7mv4Y",
  "https://www.youtube.com/shorts/D14dWTetLoc",
  "https://www.youtube.com/shorts/WPVXDtdOVrk",
];
export const servicesData: Service[] = [
  {
    id: "single-edit",
    title: "Single edit",
    description: "A single short or long form video edit",
    price: "199",
    availability: "3 spots available",
    buttonText: "Book a call",
    variant: "light",
    features: [
      "One fully-edited video (short or long-form)",
      "Fast 3-5 day turnaround",
      "Captions/subtitles included",
      "Custom intro/outro added",
      "On-brand motion graphics",
      "Royalty-free music + SFX",
      "Color grading & sound mixing",
      "Thumbnail or cover frame included",
      "1 round of revisions",
    ],
  },
  {
    id: "monthly-subscription",
    title: "Monthly subscription",
    description: "Unlimited edits and revisions",
    price: "1299",
    pricePrefix: "/month",
    availability: "1 spot available",
    buttonText: "Subscribe",
    variant: "light",
    features: [
      "Unlimited video edits",
      "Unlimited revisions",
      "Dedicated video editor",
      "Priority 1-3 day delivery",
      "Long-form video repurposing",
      "Custom brand elements",
      "Strategy support for content pacing",
      "Captions styled for retention",
      "Unlimited short-form video edits",
    ],
  },
  {
    id: "custom",
    title: "Custom",
    description: "Editing that better suits how you work",
    buttonText: "Book a call",
    variant: "dark",
    features: [
      "Mixed short + long-form editing",
      "Flexible delivery & workflow",
      "Ongoing creative collaboration",
    ],
  },
  {
    id: "still-deciding",
    title: "Still can't decide?",
    description: "Let's figure out what you need",
    buttonText: "Let's talk",
    variant: "dark",
  },
];

export const testimonials = [
  {
    name: "MrBeast",
    comment:
      "This has completely transformed how I manage my content. The results speak for themselves - absolutely incredible experience!",
    stars: 5,
    profileImage: "/mrbeast.jpg",
    subscribers: "348M",
  },
  {
    name: "Kai Cenat",
    comment:
      "No cap, this is fire! Been using it for months and it's helped me connect with my community on another level. W service fr fr.",
    stars: 5,
    profileImage: "/kaicenat.png",
    subscribers: "16.8M",
  },
  {
    name: "Ankur Warikoo",
    comment:
      "As someone who values efficiency and clarity, I can confidently say this exceeds all expectations. Highly recommended for creators!",
    stars: 5,
    profileImage: "/warikoo.png",
    subscribers: "7.8M",
  },
  {
    name: "Iman Gadzhi",
    comment:
      "I've tried everything in the market. Nothing comes close to this level of quality and attention to detail. Game changer for serious creators.",
    stars: 5,
    profileImage: "/imangadzhi.png",
    subscribers: "4.2M",
  },
  {
    name: "Ali Abdaal",
    comment:
      "The productivity gains are real. I've recommended this to my entire team and everyone loves it. Perfect for content creators!",
    stars: 5,
    profileImage: "/abdal.png",
    subscribers: "5.4M",
  },
  {
    name: "MKBHD",
    comment:
      "Clean, intuitive, and powerful. This is exactly what the creator economy needed. The attention to detail is impressive.",
    stars: 5,
    profileImage: "/mkbhd.png",
    subscribers: "19.3M",
  },
  {
    name: "Graham Stephan",
    comment:
      "From a financial perspective, the ROI on this is insane. It's paid for itself many times over. Every creator needs this!",
    stars: 5,
    profileImage: "/graham.png",
    subscribers: "4.5M",
  },
  {
    name: "Dhruv Rathee",
    comment:
      "The best decision I made for my channel this year. Simple, effective, and the support team is exceptional. Truly outstanding!",
    stars: 5,
    profileImage: "/dhruv.png",
    subscribers: "24.9M",
  },
];

export const faqData = [
  {
    number: "01",
    question: "What platforms do you edit videos for?",
    answer:
      "We specialize in short-form content for TikTok, Instagram Reels, and YouTube Shorts, as well as long-form videos for YouTube, podcasts, and interviews. Every video is formatted specifically for the platform it's meant for, ensuring optimal quality and performance.",
  },
  {
    number: "02",
    question: "How does the editing process work?",
    answer:
      "Once you send your footage, we'll review your content, confirm the style you're going for, and get to work. You'll receive the first draft within a few days, and we include revisions to make sure the final video matches your vision.",
  },
  {
    number: "03",
    question: "Can you add captions, music, and effects?",
    answer:
      "Yes! All edits include captions, licensed background music, sound effects, and custom motion graphics if needed. We use proven editing techniques to increase watch time and engagement, while keeping everything aligned with your brand and tone.",
  },
  {
    number: "04",
    question: "What's your turnaround time?",
    answer:
      "Turnaround depends on the package, but typically short-form edits are delivered within 2–4 days, and long-form within 5–7. Need something faster? We also offer express delivery options on request.",
  },
  {
    number: "05",
    question: "Do you offer content planning or strategy help?",
    answer:
      "Absolutely. We provide optional support around content structure, hook ideas, pacing, and posting schedules to help your videos perform better. Whether you're just starting out or scaling up, we're here to guide your growth.",
  },
  {
    number: "06",
    question: "What if I'm not happy with the first edit?",
    answer:
      "No worries—we include revisions in every package. You'll have a chance to give feedback, and we'll fine-tune the video until it's exactly what you're looking for. Our goal is to make sure you're 100% happy with the result.",
  },
  {
    number: "07",
    question: "Can you work with existing brand guidelines?",
    answer:
      "Yes. Whether you have specific fonts, color schemes, logos, or animation styles, we'll make sure every edit matches your brand identity. If you don't have a set style yet, we can help create one that fits your content.",
  },
];
