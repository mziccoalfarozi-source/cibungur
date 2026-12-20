"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedHeadingProps {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export default function AnimatedHeading({
  text,
  as: Tag = "h2",
  className = "",
}: AnimatedHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const words = el.querySelectorAll(".gsap-word");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.045,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text]);

  const wordList = text.split(" ");

  return (
    <Tag ref={containerRef} className={className}>
      {wordList.map((word, idx) => (
        <span
          key={idx}
          className="gsap-word inline-block mr-[0.26em] will-change-transform"
        >
          {word}
        </span>
      ))}
    </Tag>
  );
}
