"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const MapSection = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();

            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.from(containerRef.current, {
                    y: 30,
                    opacity: 0,
                    duration: 0.85,
                    ease: "power3.out",
                    clearProps: "transform",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 86%",
                        once: true,
                    },
                });
            });
        },
        { scope: containerRef }
    );

    return (
        <div ref={containerRef} className="w-full h-[40vh] md:h-[60vh]">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.4143034420495!2d76.28925319999999!3d9.9825944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d48c5bdd4d1%3A0x8264662d9b478719!2sPremier%20Timbers!5e0!3m2!1sen!2sin!4v1797249262021!5m2!1sen!2sin" className="h-full w-full" style={{ border: 0 }} loading="lazy" ></iframe>
        </div>
    );
}

export default MapSection;

