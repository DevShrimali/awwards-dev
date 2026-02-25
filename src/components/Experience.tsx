'use client';

import React from 'react';

const experiences = [
    {
        year: '2024',
        roles: [
            {
                title: 'UI / UX designer',
                company: 'EnlightVision Technologies',
                desc: 'Ahmedabad, India • Aug 2024 — Present • Skills: User Research, Visual Design, Interaction Design, Prototyping, Collaboration.',
            },
        ],
    },
    {
        year: '2021',
        roles: [
            {
                title: 'UI / UX Designer',
                company: 'Konzept Solutions',
                desc: 'Ahmedabad, India • Mar 2021 — Mar 2024 • Skills: User Research, Wireframing, Adobe XD, Design Systems, Collaboration.',
            },
        ],
    },
    {
        year: '2020',
        roles: [
            {
                title: 'Website & Graphic Designer',
                company: 'VMG Software Solutions',
                desc: 'Gandhinagar, India • Oct 2020 — Feb 2021 • Skills: User Research, Web Design, HTML/CSS, Graphic Design, Collaboration.',
            },
        ],
    },
    {
        year: '2019',
        roles: [
            {
                title: 'Graphic Designer',
                company: 'Pixeltec Digital Wallpaper',
                desc: 'Ahmedabad, India • Apr 2019 — Oct 2020 • Skills: User Research, Visual Design, Print Design, Branding, Custom Wallpapers.',
            },
        ],
    },
];

export default function Experience() {
    return (
        <section id="experience" className="w-full min-h-screen bg-[#1a1917] py-32 border-t border-white/5 relative">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="mb-32">
                    <span className="text-white/40 font-mono text-sm tracking-[0.3em] uppercase block mb-2">
                        Work Experience
                    </span>
                    <h2 className="text-4xl md:text-5xl font-mono uppercase tracking-tighter text-[#f8f5f2]">
                        Track Record
                    </h2>
                </div>

                <div className="flex flex-col w-full relative">
                    {experiences.map((exp, index) => (
                        <div key={index} className="relative flex flex-col md:flex-row pb-32 last:pb-0 group">

                            {/* Sticky Year Category */}
                            <div className="md:w-1/3 relative">
                                <div className="md:sticky top-32">
                                    <span className="text-[12vw] md:text-[8vw] font-mono font-bold uppercase tracking-tighter text-white/5 leading-none absolute -top-8 -left-4 pointer-events-none group-hover:text-white/10 transition-colors duration-500">
                                        {exp.year}
                                    </span>
                                    <h3 className="text-[#f8f5f2] text-2xl font-mono uppercase tracking-widest relative z-10 pt-4">
                                        {exp.year}
                                    </h3>
                                </div>
                            </div>

                            {/* Roles Container */}
                            <div className="md:w-2/3 flex flex-col gap-16 mt-16 md:mt-0 relative z-10">
                                {exp.roles.map((role, rIndex) => (
                                    <div key={rIndex} className="flex flex-col gap-4 border-l border-white/20 pl-8">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                                            <h4 className="text-[#e2e2e2] text-xl md:text-2xl font-mono uppercase tracking-widest">
                                                {role.title}
                                            </h4>
                                            <span className="text-white/50 text-xs font-mono tracking-widest uppercase">
                                                @ {role.company}
                                            </span>
                                        </div>
                                        <p className="text-[#e2e2e2] text-sm md:text-base leading-relaxed tracking-wide font-mono uppercase max-w-xl opacity-80 mt-4">
                                            {role.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
