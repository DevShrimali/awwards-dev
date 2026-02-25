'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const title1Ref = useRef<HTMLHeadingElement>(null);
    const title2Ref = useRef<HTMLHeadingElement>(null);
    const textRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        // Initial entrance animations
        const tl = gsap.timeline();

        tl.fromTo(
            [title1Ref.current, title2Ref.current],
            { y: 100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.5, stagger: 0.2, ease: 'power4.out', delay: 0.2 }
        );

        tl.fromTo(
            textRef.current,
            { opacity: 0, x: -20 },
            { opacity: 1, x: 0, duration: 1, ease: 'power2.out' },
            '-=1'
        );

        // Initial simple parallax effect setup (will tie to ScrollTrigger later in main page assembly)
    }, []);

    return (
        <section
            id="home"
            ref={containerRef}
            className="relative w-full min-h-[150vh] flex flex-col justify-start items-center bg-transparent pt-[30vh] pointer-events-none"
        >
            <div className="relative z-10 w-full max-w-7xl px-6 md:px-12 flex flex-col items-start pointer-events-auto">
                <h1
                    ref={title1Ref}
                    className="text-[12vw] leading-[0.85] tracking-tighter uppercase text-[#f8f5f2] mix-blend-difference font-satoshi"
                >
                    THE PRODUCT
                </h1>
                <h1
                    ref={title2Ref}
                    className="text-[12vw] leading-[0.85] tracking-tighter uppercase text-[#f8f5f2] mix-blend-difference ml-[10vw] font-satoshi"
                >
                    ALCHEMIST
                </h1>

                <div className="mt-32 max-w-xl self-end mr-[5vw]">
                    <p
                        ref={textRef}
                        className="text-lg md:text-xl text-[#f5f5f5]/80 leading-relaxed tracking-wide font-mono uppercase"
                    >
                        Senior UX Designer <br></br>
                        Transforming complex systems into intuitive human experiences through strategic thinking and precise execution.
                    </p>
                </div>
            </div>
        </section>
    );
}
