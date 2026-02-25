'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import gsap from 'gsap';

export default function Navbar() {
    const hoverSound = useRef<HTMLAudioElement | null>(null);
    const [activeSection, setActiveSection] = useState<string>('');

    useEffect(() => {
        hoverSound.current = new Audio('https://assets.codepen.io/7558/preloader-2s-001.mp3');
        hoverSound.current.volume = 0.3;

        // Intersection Observer for Scroll Spy
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -70% 0px', // Adjusted for better detection
            threshold: 0,
        };

        const observerCallback = (entries: IntersectionObserverEntry[]) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        // Sections to observe
        const sections = ['about', 'skills', 'process', 'work', 'experience', 'certifications', 'connect'];
        sections.forEach((id) => {
            const element = document.getElementById(id);
            if (element) {
                observer.observe(element);
            }
        });

        return () => {
            sections.forEach((id) => {
                const element = document.getElementById(id);
                if (element) {
                    observer.unobserve(element);
                }
            });
        };
    }, []);

    const handleMouseEnter = () => {
        if (hoverSound.current) {
            hoverSound.current.currentTime = 0;
            hoverSound.current.play().catch(() => { });
        }
    };

    const handleMouseLeave = () => {
        // Only audio feedback now
    };

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            const offset = 0;
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = element.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <header className="fixed top-0 left-0 w-full h-[80px] z-[100] flex items-center bg-transparent pointer-events-none">
            <div className="w-full grid grid-cols-12 gap-4 items-center px-4 md:px-8 h-full pointer-events-auto">

                {/* Logo Container (Columns 1-2) */}
                <div className="col-span-3 md:col-span-2 relative flex items-center h-8 group cursor-pointer">
                    <div className="relative w-full h-full" onClick={(e) => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <div className="absolute top-1/2 left-0 w-[1.8rem] h-[1.8rem] rounded-full bg-[#f5f5f5] -translate-y-1/2 transition-transform duration-500 ease-[cubic-bezier(0.445,0.05,0.55,0.95)] group-hover:-translate-x-2" />
                        <div className="absolute top-1/2 left-[1rem] w-[1.8rem] h-[1.8rem] rounded-full bg-[#f5f5f5] -translate-y-1/2 mix-blend-exclusion transition-transform duration-500 ease-[cubic-bezier(0.445,0.05,0.55,0.95)] group-hover:translate-x-2" />
                    </div>
                </div>

                {/* Main Nav */}
                <nav className="col-span-6 md:col-span-8 flex justify-center">
                    <ul className="flex list-none gap-8 flex-wrap justify-center m-0 p-0">
                        {['about', 'skills', 'process', 'work', 'experience', 'certifications'].map((section) => (
                            <li
                                key={section}
                                className="relative cursor-pointer group/nav"
                                onMouseEnter={handleMouseEnter}
                                onMouseLeave={handleMouseLeave}
                            >
                                <a
                                    href={`#${section}`}
                                    onClick={(e) => scrollToSection(e, section)}
                                    className={`text-[#f5f5f5] no-underline text-[11px] font-mono tracking-widest uppercase block relative transition-opacity duration-300 ${activeSection === section ? 'opacity-100' : 'opacity-40 hover:opacity-100'
                                        }`}
                                >
                                    {section === 'certifications' ? 'awards' : section}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Contact Link */}
                <div className="col-span-3 md:col-span-2 text-right relative cursor-pointer" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                    <a
                        href="#connect"
                        onClick={(e) => scrollToSection(e, 'connect')}
                        className={`text-[#f5f5f5] no-underline text-[11px] font-mono tracking-widest uppercase transition-opacity duration-300 relative ${activeSection === 'connect' ? 'opacity-100' : 'opacity-40 hover:opacity-100'
                            }`}
                    >
                        +CONTACT
                    </a>
                </div>

            </div>
        </header>
    );
}
