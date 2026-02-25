'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const allProjects = [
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
    {
        id: '04',
        title: 'B2B SaaS Analytics Dashboard Redesign',
        category: 'B2B SAAS',
        image: 'https://www.devux.in/brotomotive-laptop-mockup.png', // Reusing placeholder
    },
    {
        id: '05',
        title: 'Luxury Lifestyle E-Commerce Concept',
        category: 'E-COMMERCE',
        image: 'https://www.devux.in/flight-booking-cover-hq.jpg',
    },
    {
        id: '06',
        title: 'Next-Gen Crypto Trading Platform UI',
        category: 'FINTECH',
        image: 'https://www.devux.in/fintech-ux/cover.jpg',
    }
];

export default function WorkPage() {
    const [filter, setFilter] = useState('ALL');

    const categories = ['ALL', ...Array.from(new Set(allProjects.map(p => p.category)))];

    const filteredProjects = filter === 'ALL'
        ? allProjects
        : allProjects.filter(p => p.category === filter);

    return (
        <div className="relative min-h-screen bg-[#0a0a0a] text-[#f5f5f5] pt-12 md:pt-24 pb-44 px-6 md:px-16">
            {/* Top Navigation / Back button */}
            <div className="mb-12 md:mb-16">
                <Link href="/" className="inline-flex items-center gap-2 font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-white/50 hover:text-white transition-colors duration-300">
                    <span>←</span> BACK TO HOME
                </Link>
            </div>

            <div className="mb-12 md:mb-20">
                <p className="font-mono text-[10px] md:text-sm tracking-[0.3em] uppercase text-white/40 mb-4">ARCHIVE</p>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-mono uppercase tracking-tighter text-white">
                    All Case Studies
                </h1>
            </div>

            {/* Filter Section */}
            <div className="flex flex-wrap gap-3 md:gap-4 mb-16">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-4 md:px-6 py-2 border font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase transition-all duration-300 ${filter === cat
                                ? 'border-white bg-white text-[#0a0a0a]'
                                : 'border-white/20 text-white/60 hover:border-white/50 hover:text-white'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16 transition-all duration-500">
                {filteredProjects.map((project, index) => (
                    <div
                        key={project.id}
                        className="group relative flex flex-col animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both"
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        <div className="flex justify-between items-center mb-4 font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase text-white/40">
                            <span>{project.id}</span>
                            <span>{project.category}</span>
                        </div>

                        <div className="relative aspect-[3/4] overflow-hidden bg-[#111] cursor-pointer">
                            <div
                                className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-700 ease-in-out group-hover:scale-105"
                                style={{ backgroundImage: `url(${project.image})` }}
                            />

                            <div className="absolute inset-0 z-10 transition-opacity duration-700 pointer-events-none mix-blend-overlay opacity-40 group-hover:opacity-0"
                                style={{
                                    backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)',
                                    backgroundSize: '4px 4px',
                                }}
                            />

                            <div className="absolute inset-0 z-5 transition-all duration-700 pointer-events-none opacity-40 group-hover:opacity-0 bg-black mix-blend-multiply" />

                            {/* Floating Circular Arrow */}
                            <div className="absolute bottom-6 right-6 z-20 w-12 h-12 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center translate-y-4 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                                <span className="text-xl md:text-2xl text-[#0a0a0a]">↗</span>
                            </div>
                        </div>

                        <div className="mt-6 md:mt-8">
                            <h4 className="text-2xl md:text-3xl font-mono font-bold uppercase tracking-tighter text-[#f8f5f2] group-hover:text-white transition-colors duration-300">
                                {project.title}
                            </h4>
                        </div>
                    </div>
                ))}

                {filteredProjects.length === 0 && (
                    <div className="col-span-full py-20 text-center font-mono text-white/50 text-sm tracking-widest uppercase">
                        No projects found for {filter}
                    </div>
                )}
            </div>
        </div>
    );
}
