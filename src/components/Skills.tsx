'use client';

import React, { useState } from 'react';

const skillCategories = [
    {
        id: '01',
        name: 'Design Systems',
        tools: ['Components', 'Variable', 'State', 'Widgets', 'UI Kits'],
        description: 'Architecting scalable, brutally consistent UI foundations.',
    },
    {
        id: '02',
        name: 'Prototype',
        tools: ['Figma Make', 'Protopie', 'Framer', 'Lovable'],
        description: 'Breathing life into static pixels with high-fidelity motion.',
    },
    {
        id: '03',
        name: 'User Research',
        tools: ['User testing', 'Notion', 'Miro'],
        description: 'Extracting signal from noise through deep human insight.',
    },
    {
        id: '04',
        name: 'Architecture',
        tools: ['Figjam', 'Octopus.do', 'Relume.do', 'Google Stitich'],
        description: 'Structuring complex data into intuitive mental models.',
    },
];

export default function Skills() {
    const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

    return (
        <section id="skills" className="w-full min-h-screen bg-[#1a1917] flex items-center justify-center py-32 border-t border-white/5 relative overflow-hidden">

            {/* Background grid texture */}
            <div
                className="absolute inset-0 pointer-events-none opacity-20"
                style={{
                    backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)`,
                    backgroundSize: '4rem 4rem'
                }}
            />

            <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Left Side: The List */}
                    <div className="flex flex-col border-l border-white/20">
                        {skillCategories.map((category) => (
                            <div
                                key={category.id}
                                className="relative group border-b border-white/10 last:border-0 cursor-pointer"
                                onMouseEnter={() => setHoveredCategory(category.id)}
                                onMouseLeave={() => setHoveredCategory(null)}
                            >
                                {/* The "Snappy Square" Hover Indicator */}
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-8 bg-white/10 transition-all duration-300 group-hover:w-full group-hover:bg-white/5 pointer-events-none" />
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-white scale-y-0 origin-top transition-transform duration-300 group-hover:scale-y-100 pointer-events-none" />

                                <div className="flex items-center space-x-8 px-8 py-10 relative z-10 transition-transform duration-300 group-hover:translate-x-4">
                                    <span className="text-[#e2e2e2] text-sm font-mono tracking-widest">{category.id}</span>
                                    <span className="text-[#f8f5f2] text-3xl font-mono uppercase tracking-widest">{category.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right Side: The Reveal */}
                    <div className="flex items-center justify-center lg:justify-start lg:pl-16 min-h-[300px]">
                        {skillCategories.map((category) => (
                            <div
                                key={`reveal-${category.id}`}
                                className={`absolute transition-all duration-500 ease-out flex flex-col space-y-6 ${hoveredCategory === category.id
                                    ? 'opacity-100 translate-y-0 blur-none'
                                    : 'opacity-0 translate-y-8 blur-[4px] pointer-events-none'
                                    }`}
                            >
                                <p className="text-[#e2e2e2] text-xl font-mono max-w-md uppercase leading-relaxed">
                                    {category.description}
                                </p>

                                <div className="flex flex-wrap gap-3 mt-4">
                                    {category.tools.map((tool) => (
                                        <span
                                            key={tool}
                                            className="px-4 py-2 border border-white/20 text-white/70 text-xs font-mono tracking-widest uppercase bg-black/40 backdrop-blur-sm"
                                        >
                                            {tool}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}

                        {/* Default state when nothing is hovered */}
                        <div className={`transition-opacity duration-500 ${hoveredCategory ? 'opacity-0' : 'opacity-100'}`}>
                            <span className="text-white/20 text-sm font-mono uppercase tracking-widest flex items-center gap-4">
                                <span className="w-12 h-[1px] bg-white/20"></span>
                                Hover to decrypt structural knowledge
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
