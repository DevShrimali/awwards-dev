'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const certifications = [
    {
        title: 'B.Tech Computer Science',
        issuer: 'U.V. Patel College',
        year: '2016 — 2018',
        type: 'Degree',
        logo: 'https://www.guni.ac.in/sites/default/files/ganpat-university-logo.png'
    },
    {
        title: 'Diploma in Computer Engineering',
        issuer: 'Tolani Foundation',
        year: '2011 — 2015',
        type: 'Degree',
        logo: 'https://tolanipolytechnic.ac.in/images/logo.png'
    },
    {
        title: 'UI & UX Assessment',
        issuer: 'LearnTube.ai',
        year: 'AUG 2024',
        logo: 'https://learntube.ai/favicon.ico'
    },
    {
        title: 'Learn Illustrator CC',
        issuer: 'Udemy',
        year: 'MAR 2021',
        logo: 'https://www.vectorlogo.zone/logos/udemy/udemy-icon.svg'
    },
    {
        title: 'UX UI Process',
        issuer: 'Udemy',
        year: 'NOV 2020',
        logo: 'https://www.vectorlogo.zone/logos/udemy/udemy-icon.svg'
    },
    {
        title: 'Web Developer Mastery',
        issuer: 'ZTM Academy',
        year: 'SEP 2020',
        logo: 'https://zerotomastery.io/static/ztm-logo-dark.png'
    },
];

export default function Certifications() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const isHoveredRef = useRef(false);
    const isDraggingRef = useRef(false);
    const startXRef = useRef(0);
    const scrollLeftRef = useRef(0);
    const animationRef = useRef<number>(0);

    useEffect(() => {
        const container = scrollContainerRef.current;
        if (!container) return;

        const animateScroll = () => {
            if (!isHoveredRef.current && !isDraggingRef.current && container) {
                container.scrollLeft += 0.8;

                const oneThirdWidth = container.scrollWidth / 3;
                if (container.scrollLeft >= oneThirdWidth) {
                    container.scrollLeft -= oneThirdWidth;
                }
            }
            animationRef.current = requestAnimationFrame(animateScroll);
        };

        animationRef.current = requestAnimationFrame(animateScroll);

        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, []);

    const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
        isDraggingRef.current = true;
        isHoveredRef.current = true;
        if (scrollContainerRef.current) {
            const pageX = 'touches' in e ? e.touches[0].pageX : (e as React.MouseEvent).pageX;
            startXRef.current = pageX - scrollContainerRef.current.offsetLeft;
            scrollLeftRef.current = scrollContainerRef.current.scrollLeft;
        }
    };

    const handleMouseLeave = () => {
        isHoveredRef.current = false;
        isDraggingRef.current = false;
    };

    const handleMouseUp = () => {
        isDraggingRef.current = false;
        isHoveredRef.current = false;
    };

    const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
        if (!isDraggingRef.current || !scrollContainerRef.current) return;
        const pageX = 'touches' in e ? e.touches[0].pageX : (e as React.MouseEvent).pageX;
        const x = pageX - scrollContainerRef.current.offsetLeft;
        const walk = (x - startXRef.current) * 2;
        scrollContainerRef.current.scrollLeft = scrollLeftRef.current - walk;
    };

    const scroll = (direction: 'left' | 'right') => {
        const container = scrollContainerRef.current;
        if (!container) return;

        const card = container.children[0] as HTMLElement | undefined;
        const scrollAmount = card ? card.offsetWidth + 48 : 468;
        const currentScroll = container.scrollLeft;
        const newScroll = direction === 'left'
            ? currentScroll - scrollAmount
            : currentScroll + scrollAmount;

        container.scrollTo({
            left: newScroll,
            behavior: 'smooth'
        });
    };

    return (
        <section id="certifications" className="w-full bg-[#1a1917] py-32 border-t border-white/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                <div>
                    <span className="text-white/40 font-mono text-sm tracking-[0.3em] uppercase block mb-2">
                        Recognition
                    </span>
                    <h2 className="text-4xl md:text-5xl font-mono uppercase tracking-tighter text-[#f8f5f2]">
                        Certifications & Awards
                    </h2>
                </div>

                {/* Navigation Arrows */}
                <div className="flex gap-4">
                    <button
                        onClick={() => scroll('left')}
                        className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/40 transition-all duration-300"
                    >
                        <span>←</span>
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/40 transition-all duration-300"
                    >
                        <span>→</span>
                    </button>
                </div>
            </div>

            <div
                ref={scrollContainerRef}
                className="flex gap-12 px-6 md:p-24 overflow-x-auto no-scrollbar pb-12 cursor-grab active:cursor-grabbing select-none"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                onMouseEnter={() => isHoveredRef.current = true}
                onMouseLeave={handleMouseLeave}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseMove={handleMouseMove}
                onTouchStart={(e) => { isHoveredRef.current = true; handleMouseDown(e); }}
                onTouchEnd={() => { isHoveredRef.current = false; handleMouseUp(); }}
                onTouchMove={handleMouseMove}
            >
                {[...certifications, ...certifications, ...certifications].map((item, index) => (
                    <div key={index} className="flex-shrink-0 group relative h-full">
                        <div
                            className="w-[320px] md:w-[420px] h-full min-h-[340px] flex flex-col transition-all duration-500 ease-out bg-transparent group-hover:bg-[#161616] cursor-pointer border border-white/5 group-hover:border-white/10 relative overflow-hidden"
                        >
                            {/* Geometric Certificate Background Patterns */}
                            <div className="absolute inset-0 pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity duration-700">
                                {/* Large subtle corner circle */}
                                <div className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full border border-white/10" />
                                <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full border border-white/5" />
                                <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full border border-white-[0.02]" />

                                {/* Top left micro grid */}
                                <div className="absolute top-12 right-12 w-16 h-16 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent background-size-[4px_4px]"
                                    style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '8px 8px' }} />

                                {/* Simple Certificate Seal vector representation */}
                                <svg className="absolute bottom-10 -left-6 w-32 h-32 opacity-10 rotate-45 transform" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                                    <path stroke="white" strokeWidth="0.5" d="M50 0L55 45L100 50L55 55L50 100L45 55L0 50L45 45Z" />
                                    <circle cx="50" cy="50" r="20" stroke="white" strokeWidth="0.5" strokeDasharray="2 4" />
                                    <circle cx="50" cy="50" r="10" stroke="white" strokeWidth="0.5" />
                                </svg>
                            </div>

                            <div className="flex-1 flex flex-col font-sans p-8 md:p-10 relative z-10">
                                {/* Badge */}
                                <div className="self-start mb-6">
                                    <span className={`inline-block px-3 py-1 rounded-md text-xs font-medium tracking-wide transition-colors duration-500 border ${item.type === 'Degree'
                                        ? 'bg-blue-500/10 text-blue-300 border-blue-500/20 group-hover:bg-blue-600/20 group-hover:border-blue-500/40 group-hover:text-blue-200'
                                        : 'bg-white/5 text-white/60 border-white/5 group-hover:bg-white/10 group-hover:border-white/10 group-hover:text-white/90'
                                        }`}>
                                        {item.type || 'Certificate'}
                                    </span>
                                </div>

                                {/* Title */}
                                <h3 className="text-xl md:text-[22px] text-white/90 group-hover:text-white mb-3 leading-[1.4] font-normal tracking-tight transition-colors duration-500">
                                    {item.title}
                                </h3>

                                {/* Subtext */}
                                <p className="text-white/40 group-hover:text-white/60 text-sm md:text-[15px] leading-relaxed mb-10 font-light transition-colors duration-500">
                                    {item.issuer}
                                </p>

                                {/* Footer: Date and Arrow */}
                                <div className="mt-auto">
                                    <div className="flex justify-between items-center border-t border-white/5 group-hover:border-white/10 pt-6 transition-colors duration-500">
                                        <span className="text-sm font-normal text-white/40 group-hover:text-white/70 transition-colors duration-500">
                                            {item.year.includes('—') ? item.year.split('—')[1].trim() : item.year}
                                        </span>
                                        <svg
                                            className="w-5 h-5 text-white/20 group-hover:text-white/80 transition-transform duration-500 group-hover:translate-x-1"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12h16m0 0l-6-6m6 6l-6 6" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
