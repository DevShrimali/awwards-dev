'use client';

import React from 'react';
import Link from 'next/link';
const projects = [
    {
        id: '01',
        title: 'Fintech Mobile App — Payments & Wallet Experience',
        category: 'FINTECH',
        image: 'https://www.devux.in/fintech-ux/cover.jpg',
    },
    {
        id: '02',
        title: 'Event & Club Ticket Booking App',
        category: 'EXPERIENCES',
        image: 'https://www.devux.in/flight-booking-cover-hq.jpg',
    },
    {
        id: '03',
        title: 'Auto Repair: Web Driving Sales',
        category: 'AUTOMOTIVE',
        image: 'https://www.devux.in/brotomotive-laptop-mockup.png',
    },
];

export default function Work() {
    return (
        <section
            id="work"
            className="relative w-full bg-[#0a0a0a] text-[#f5f5f5] pb-44 pt-24 md:pt-40 border-t border-white/5"
        >
            {/* Architectural Grid Lines */}
            <div className="absolute inset-x-0 top-0 bottom-0 pointer-events-none grid grid-cols-1 md:grid-cols-3 px-6 md:px-16">
                <div className="border-l border-white/5 h-full" />
                <div className="border-l border-white/5 h-full" />
                <div className="border-l border-white/5 border-r h-full hidden md:block" />
            </div>

            {/* Header Area in 3rd column grid for alignment */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 px-6 md:px-16 mb-12 md:mb-24 gap-12">
                <div className="md:col-span-2">
                    <p className="font-mono text-[10px] md:text-sm tracking-[0.3em] uppercase text-white/40 mb-2">CASE STUDIES</p>
                    <h2 className="text-4xl md:text-5xl font-mono uppercase tracking-tighter text-white">
                        Most Recent<br />Projects
                    </h2>
                </div>

                {/* View All Projects Button - Aligned to 3rd column */}
                <div className="flex items-end justify-start md:justify-end">
                    <Link href="/work" className="px-10 py-4 border border-white/20 text-white font-mono text-xs tracking-[0.3em] uppercase hover:bg-white hover:text-[#0a0a0a] transition-all duration-500">
                        View All Projects
                    </Link>
                </div>
            </div>

            {/* Staggered Grid */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 px-6 md:px-16 gap-x-12 md:gap-x-16">
                {projects.map((project, index) => (
                    <div
                        key={project.id}
                        className={`group relative flex flex-col mb-16 md:mb-0 ${index === 1 ? 'md:mt-48' : 'md:mt-0'
                            }`}
                    >
                        {/* Micro-Typography Metadata */}
                        <div className="flex justify-between items-center mb-4 font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-white/40">
                            <span>{project.id}</span>
                            <span>{project.category}</span>
                        </div>

                        {/* Image Container with Dither Reveal */}
                        <div className="relative aspect-[3/4] overflow-hidden bg-[#111]">
                            {/* Base Image */}
                            <div
                                className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-700 ease-in-out group-hover:scale-105"
                                style={{ backgroundImage: `url(${project.image})` }}
                            />

                            {/* Dither / Halftone Overlay (White/Gray) */}
                            <div className="absolute inset-0 z-10 transition-opacity duration-700 pointer-events-none mix-blend-overlay opacity-40 group-hover:opacity-0"
                                style={{
                                    backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)',
                                    backgroundSize: '4px 4px',
                                }}
                            />

                            {/* Dark Tint Reveal Overlay */}
                            <div className="absolute inset-0 z-5 transition-all duration-700 pointer-events-none opacity-40 group-hover:opacity-0 bg-black mix-blend-multiply" />

                            {/* Floating Circular Arrow */}
                            <div className="absolute bottom-6 right-6 z-20 w-14 h-14 bg-white rounded-full flex items-center justify-center translate-y-4 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                                <span className="text-2xl text-[#0a0a0a]">↗</span>
                            </div>
                        </div>

                        {/* Project Title */}
                        <div className="mt-8">
                            <h4 className="text-3xl md:text-4xl font-mono font-bold uppercase tracking-tighter text-[#f8f5f2]">
                                {project.title}
                            </h4>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
