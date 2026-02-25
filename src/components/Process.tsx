'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
    {
        phase: '01. DISCOVER',
        title: 'Deconstruct',
        desc: 'Immersing in the problem space. Auditing architectures, analyzing friction, and defining core constraints.',
    },
    {
        phase: '02. DEFINE',
        title: 'Architect',
        desc: 'Structuring the invisible. Creating robust information architectures, user flows, and aligning on the strategic narrative.',
    },
    {
        phase: '03. DESIGN',
        title: 'Systematize',
        desc: 'Translating strategy into interface. Building brutal, functional aesthetics and modular design systems that scale.',
    },
    {
        phase: '04. REFINE',
        title: 'Validate',
        desc: 'Testing assumptions against reality. Prototyping interactions and iterating based on quantitative and qualitative feedback.',
    },
];

export default function Process() {
    const containerRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current || !trackRef.current || !lineRef.current) return;

        // Get the total scroll distance based on the track width minus viewport width
        const scrollWidth = trackRef.current.scrollWidth - window.innerWidth + 200; // Added buffer

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: `+=${scrollWidth}`,
                scrub: 1,
                pin: true,
                anticipatePin: 1,
            },
        });

        // Animate the expanding line
        tl.to(lineRef.current, {
            scaleX: 1,
            ease: 'none',
        }, 0);

        // Animate the horizontal tracking (panning right)
        tl.to(trackRef.current, {
            x: -scrollWidth,
            ease: 'none',
        }, 0);

        // Cleanup
        return () => {
            ScrollTrigger.getAll().forEach(t => {
                if (t.trigger === containerRef.current) t.kill();
            });
        };
    }, []);

    return (
        <section
            id="process"
            ref={containerRef}
            className="relative w-full h-screen bg-[#1a1917] overflow-hidden flex flex-col justify-center border-t border-white/5"
        >
            <div className="absolute top-32 left-12 md:left-24 z-20">
                <span className="text-white/40 font-mono text-sm tracking-[0.3em] uppercase block mb-2">
                    My Framework
                </span>
                <h2 className="text-4xl md:text-5xl font-mono uppercase tracking-tighter text-[#f8f5f2]">
                    Methodology
                </h2>
            </div>

            {/* The scrolling track */}
            <div
                ref={trackRef}
                className="flex items-center relative h-full pt-32 w-max px-[30vw]"
            >
                {/* The connecting horizontal line */}
                <div
                    ref={lineRef}
                    className="absolute left-[30vw] right-[30vw] top-1/2 -translate-y-1/2 h-[1px] bg-white/20 origin-left scale-x-0"
                />

                {processSteps.map((step, index) => (
                    <div
                        key={index}
                        className="w-[400px] md:w-[600px] flex-shrink-0 relative group px-12"
                    >
                        {/* The Node */}
                        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-4 h-4 bg-[#1a1917] border border-white/40 rounded-full group-hover:scale-150 group-hover:bg-white transition-all duration-300 z-10" />

                        <div className="pl-8">
                            <span className="text-white/40 font-mono text-sm tracking-widest block mb-4">
                                {step.phase}
                            </span>
                            <h3 className="text-3xl font-mono uppercase text-[#e2e2e2] mb-6 whitespace-nowrap">
                                {step.title}
                            </h3>
                            <p className="text-white/60 font-mono text-sm leading-loose max-w-sm uppercase">
                                {step.desc}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
