import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Project {
  title: string;
  category: string;
  tools: string;
  image: string;
  link: string;
}

const projects: Project[] = [
  {
    title: "Edu2All School ERP",
    category: "School Management ERP",
    tools: "React, Java",
    image: "/images/edu2all.jpg",
    link: "https://edu2all.in/",
  },
  {
    title: "Stelo Mobile App",
    category: "Mobile Application",
    tools: "React Native, Node.js",
    image: "/images/stelo.jpg",
    link: "https://stelo.in/",
  },
  {
    title: "MechLynq",
    category: "Automotive Platform",
    tools: "Next.js, Motion",
    image: "/images/mechlynq.jpg",
    link: "https://mechlynq.com/",
  },
  {
    title: "HRvico",
    category: "HR Management SaaS",
    tools: "React, Node.js",
    image: "/images/hrvico.jpg",
    link: "https://hrvico.com/",
  },
  {
    title: "Scriwo",
    category: "WhatsApp Inbox & CRM",
    tools: "Next.js, Node.js",
    image: "/images/scriwo.jpg",
    link: "https://www.scriwo.com/",
  },
  {
    title: "Moteligo",
    category: "Hotel Management Software",
    tools: "React, Java",
    image: "/images/moteligo.jpg",
    link: "https://moteligo.in/",
  },
];

const Work = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const workFlex = document.querySelector(".work-flex") as HTMLElement;
      const workContainer = document.querySelector(
        ".work-container"
      ) as HTMLElement;
      if (!workFlex || !workContainer) return;

      const getTranslateX = () => {
        const boxes = document.querySelectorAll(".work-box");
        const workContainer = document.querySelector(
          ".work-container"
        ) as HTMLElement;
        if (!boxes.length || !workContainer) return 0;

        let totalBoxesWidth = 0;
        boxes.forEach((box) => {
          totalBoxesWidth += (box as HTMLElement).offsetWidth;
        });

        const containerWidth = workContainer.clientWidth;
        return Math.max(0, totalBoxesWidth - containerWidth);
      };

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-section",
          start: "top top",
          end: () => `+=${getTranslateX()}`,
          scrub: true,
          pin: true,
          pinSpacing: true,
          pinType: document.querySelector("#smooth-content")
            ? "transform"
            : "fixed",
          id: "work",
          invalidateOnRefresh: true,
        },
      });

      timeline.to(".work-flex", {
        x: () => -getTranslateX(),
        ease: "none",
      });

      return () => {
        timeline.kill();
        ScrollTrigger.getById("work")?.kill();
      };
    },
    { scope: containerRef }
  );

  return (
    <div className="work-section" id="work" ref={containerRef}>
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.title}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage
                image={project.image}
                alt={project.title}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
