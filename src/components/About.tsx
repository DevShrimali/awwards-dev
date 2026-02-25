'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const backgroundTextRef = useRef<HTMLHeadingElement>(null);
    const bioRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current || !backgroundTextRef.current || !bioRef.current) return;

        // Horizontal panning of massive background text
        gsap.to(backgroundTextRef.current, {
            xPercent: -50,
            ease: "none",
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
            },
        });

        // Subtly parallax the bio content
        gsap.fromTo(
            bioRef.current,
            { y: 100 },
            {
                y: -100,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1,
                },
            }
        );
    }, []);

    return (
        <section
            id="about"
            ref={sectionRef}
            className="relative w-full min-h-screen bg-[#1a1917] overflow-hidden flex items-center pt-32 pb-32 border-t border-white/5"
        >
            {/* Massive Background Text */}
            <div className="absolute top-1/4 left-0 w-[200vw] pointer-events-none opacity-[0.03]">
                <h2
                    ref={backgroundTextRef}
                    className="text-[25vw] leading-none font-bold uppercase whitespace-nowrap text-white"
                >
                    Dev UX Designer
                </h2>
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-5 flex flex-col justify-start">
                    <p className="text-[10px] md:text-sm font-mono tracking-[0.3em] uppercase text-[#f5f5f5]/60 mb-2">
                        ABOUT ME
                    </p>
                    <h3 className="text-4xl md:text-5xl font-mono uppercase tracking-tighter text-[#f8f5f2]">
                        Beyond Pixels.
                    </h3>
                </div>

                <div
                    ref={bioRef}
                    className="md:col-start-7 md:col-span-6 flex flex-col gap-8 text-[#e2e2e2] text-lg md:text-xl leading-relaxed tracking-wide font-mono uppercase"
                >
                    <p>
                        I’m Dev, a Senior UX/Product Designer specializing in transforming complex business requirements into structured, user-centered digital systems.
                    </p>
                    <p>
                        With 7+ years of experience and 30+ successfully delivered projects, I work at the intersection of strategic thinking and visual precision—leading the process from in-depth research and system architecture to high-fidelity design and developer handoff. Every decision is intentional, ensuring each interface balances clarity, usability, and measurable business impact.
                    </p>
                    <div className="mt-8 border-l border-white/20 pl-6 flex flex-wrap items-baseline gap-x-4">
                        <p className="text-white/50 text-xs tracking-widest">CURRENTLY</p>
                        <p className="text-base md:text-lg">Lead UX Designer @ EnlightVision Technologies</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
