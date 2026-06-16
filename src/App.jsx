import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import CustomEase from "gsap/src/CustomEase";
import SplitText from "gsap/src/SplitText";
import ScrollTrigger from "gsap/src/ScrollTrigger";
import { SlowMo } from "gsap/all";
gsap.registerPlugin(SplitText, CustomEase, ScrollTrigger, SlowMo);

CustomEase.create("hop", "0.9,0,0.1,1");
CustomEase.create("glide", "0.8,0,0.2,1");
const App = () => {
  useGSAP(() => {
    const counter = { value: 0 };
    let mainText = new SplitText(".main-text", {
      type: "lines",
      mask: "lines",
    });
    let navItems = new SplitText(".nav-item", {
      type: "lines",
      mask: "lines",
    });
    let tl = gsap
      .timeline()
      .from(mainText.lines, {
        y: 50,
        opacity: 0,
        ease: "hop",
        duration: 1,
        stagger: 0.05,
      })
      .to(
        ".preloader",
        {
          scale: 0.3,
          duration: 2,
          ease: "hop",
        },
        "<0.4",
      )
      .to(".preloader", {
        scale: 0.6,
        duration: 1,
        ease: "hop",
      })
      .to(".preloader", {
        scale: 2,
        duration: 1,
        ease: "glide",
      })
      .fromTo(
        ".main-content",
        {
          clipPath: "inset(100% 0 0 0)",
        },
        {
          clipPath: "inset(0% 0 0 0)",
          duration: 1,
          ease: "glide",
        },
        "<0.15",
      )
      .from(
        navItems.lines,
        {
          y: 50,
          opacity: 0,
          ease: "hop",
          duration: 1,
          stagger: 0.05,
        },
        "<0.35",
      );

    gsap.to(counter, {
      value: 103,
      duration: tl.duration(),
      ease: "power1.inOut",
      onUpdate: () => {
        document.querySelector(".number").textContent = Math.round(
          counter.value,
        );
      },
    });
  });
  return (
    <>
      <div className="h-screen bg-black relative overflow-hidden">
        <div className="absolute top-1/2 -translate-y-1/2 left-10 flex items-center gap-40 text-white">
          <p className="main-text max-w-100">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Error
            consequuntur ad, nobis numquam voluptas, natus odio quidem iste quia
            mollitia repellendus eos accusantiu
          </p>
          <p className="main-text max-w-100">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Error
            consequuntur ad, nobis numquam voluptas, natus odio quidem iste quia
            mollitia repellendus eos accusantiu
          </p>
        </div>
        <div className="absolute top-1/2 -translate-y-1/2 right-10 text-white">
          <p className="number">0</p>
        </div>
        <div className="preloader bg-blue-600 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] md:w-[50vw] h-[80vh] scale-0"></div>
        <div className="main-content h-screen bg-amber-700 text-white relative">
          <div className="fixed top-5 right-5 flex items-center">
            <ul className="flex gap-12">
              <li className="hover:text-blue-600 nav-item cursor-pointer transition duration-300">
                Home
              </li>
              <li className="hover:text-blue-600 nav-item cursor-pointer transition duration-300">
                About
              </li>
              <li className="hover:text-blue-600 nav-item cursor-pointer transition duration-300">
                Services
              </li>
              <li className="hover:text-blue-600 nav-item cursor-pointer transition duration-300">
                Contact
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
