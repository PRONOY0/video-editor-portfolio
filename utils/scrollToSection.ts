import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

const scrollToSection = (id: string, offset = 80) => {
  gsap.killTweensOf(window);

  gsap.to(window, {
    duration: 2.5, // slow & smooth
    scrollTo: { y: `#${id}`, offsetY: offset },
    ease: "power1.inOut",
  });
};

export default scrollToSection;
