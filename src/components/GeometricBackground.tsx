'use client';

import React, { useEffect, useRef } from 'react';

interface GeometricBackgroundProps {
    isLoaded: boolean;
}

export default function GeometricBackground({ isLoaded }: GeometricBackgroundProps) {
    const svgRef = useRef<SVGSVGElement>(null);
    const debugLinesRef = useRef<(HTMLParagraphElement | null)[]>([]);

    useEffect(() => {
        if (!isLoaded || !svgRef.current) return;

        const svg = svgRef.current;
        const gridLinesGroup = svg.querySelector('#grid-lines');
        const circlesOutlineGroup = svg.querySelector('#circles-outline');
        const circlesFilledGroup = svg.querySelector('#circles-filled > g');

        if (!gridLinesGroup || !circlesOutlineGroup || !circlesFilledGroup) return;

        // --- 1. Construct the SVG Elements ---

        // Draw Grid
        const gridSpacing = 48;
        for (let i = 0; i <= 40; i++) {
            const vLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
            vLine.setAttribute("class", "grid-line");
            vLine.setAttribute("x1", (i * gridSpacing).toString());
            vLine.setAttribute("y1", "0");
            vLine.setAttribute("x2", (i * gridSpacing).toString());
            vLine.setAttribute("y2", "1080");
            vLine.setAttribute("stroke", "rgba(245, 245, 245, 0.15)");
            vLine.setAttribute("stroke-width", "1");
            vLine.setAttribute("stroke-opacity", "0.3");
            gridLinesGroup.appendChild(vLine);

            if (i <= 22) {
                const hLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
                hLine.setAttribute("class", "grid-line");
                hLine.setAttribute("x1", "0");
                hLine.setAttribute("y1", (i * gridSpacing).toString());
                hLine.setAttribute("x2", "1920");
                hLine.setAttribute("y2", (i * gridSpacing).toString());
                hLine.setAttribute("stroke", "rgba(245, 245, 245, 0.15)");
                hLine.setAttribute("stroke-width", "1");
                hLine.setAttribute("stroke-opacity", "0.3");
                gridLinesGroup.appendChild(hLine);
            }
        }

        // Draw Circles
        const d = 80;
        const centerX = 960;
        const centerY = 540;

        const circleTransitions = [
            { initial: { cx: centerX - 3 * d, cy: centerY, r: d * 0.8 }, final: { cx: centerX, cy: centerY, r: 4 * d } },
            { initial: { cx: centerX + 3 * d, cy: centerY, r: d * 0.8 }, final: { cx: centerX, cy: centerY, r: 4 * d } },
            { initial: { cx: centerX, cy: centerY - 3 * d, r: d * 0.8 }, final: { cx: centerX, cy: centerY, r: 4 * d } },
            { initial: { cx: centerX, cy: centerY + 3 * d, r: d * 0.8 }, final: { cx: centerX, cy: centerY, r: 4 * d } },
            { initial: { cx: centerX - 2 * d, cy: centerY - 2 * d, r: d * 0.6 }, final: { cx: centerX, cy: centerY, r: 4 * d } },
            { initial: { cx: centerX + 2 * d, cy: centerY - 2 * d, r: d * 0.6 }, final: { cx: centerX, cy: centerY, r: 4 * d } },
            { initial: { cx: centerX - 2 * d, cy: centerY + 2 * d, r: d * 0.6 }, final: { cx: centerX, cy: centerY, r: 4 * d } },
            { initial: { cx: centerX + 2 * d, cy: centerY + 2 * d, r: d * 0.6 }, final: { cx: centerX, cy: centerY, r: 4 * d } },
            { initial: { cx: centerX - 4 * d, cy: centerY, r: d * 0.4 }, final: { cx: centerX, cy: centerY, r: 4 * d } },
            { initial: { cx: centerX + 4 * d, cy: centerY, r: d * 0.4 }, final: { cx: centerX, cy: centerY, r: 4 * d } },
            { initial: { cx: centerX, cy: centerY - 4 * d, r: d * 0.4 }, final: { cx: centerX, cy: centerY, r: 4 * d } },
            { initial: { cx: centerX, cy: centerY + 4 * d, r: d * 0.4 }, final: { cx: centerX, cy: centerY, r: 4 * d } }
        ].map(t => {
            const outline = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            outline.setAttribute("cx", t.initial.cx.toString());
            outline.setAttribute("cy", t.initial.cy.toString());
            outline.setAttribute("r", t.initial.r.toString());
            outline.setAttribute("stroke", "rgba(245, 245, 245, 0.3)");
            outline.setAttribute("stroke-width", "1");
            outline.setAttribute("fill", "none");
            circlesOutlineGroup.appendChild(outline);

            const filled = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            filled.setAttribute("cx", t.initial.cx.toString());
            filled.setAttribute("cy", t.initial.cy.toString());
            filled.setAttribute("r", t.initial.r.toString());
            filled.setAttribute("stroke", "rgba(245, 245, 245, 0.3)");
            filled.setAttribute("stroke-width", "1");
            filled.setAttribute("fill", "rgba(245, 245, 245, 0.05)");
            circlesFilledGroup.appendChild(filled);

            return { ...t, outlineCircle: outline, filledCircle: filled };
        });

        // --- 2. Setup Animation Loop ---
        let animationFrame: number;

        function updateAnimations() {
            const scrollY = window.scrollY;
            const maxScroll = Math.max(1, document.body.scrollHeight - window.innerHeight);
            const progress = Math.min(scrollY / maxScroll, 1);

            // Grid opacity fades out on scroll
            const gridOpacity = Math.max(0, 0.3 * (1 - progress * 1.5));
            document.querySelectorAll(".grid-line").forEach((line) => {
                line.setAttribute("stroke-opacity", gridOpacity.toString());
            });

            // Circles transition outwards
            circleTransitions.forEach((transition, index) => {
                const currentCx = transition.initial.cx + (transition.final.cx - transition.initial.cx) * progress;
                const currentCy = transition.initial.cy + (transition.final.cy - transition.initial.cy) * progress;
                const currentR = transition.initial.r + (transition.final.r - transition.initial.r) * progress;

                const rotation = progress * 360 * (index % 2 === 0 ? 1 : -1);
                const opacity = Math.max(0.1, 1 - progress * 0.7);

                if (transition.outlineCircle) {
                    transition.outlineCircle.setAttribute("cx", currentCx.toString());
                    transition.outlineCircle.setAttribute("cy", currentCy.toString());
                    transition.outlineCircle.setAttribute("r", currentR.toString());
                    transition.outlineCircle.setAttribute("transform", `rotate(${rotation} ${currentCx} ${currentCy})`);
                    transition.outlineCircle.setAttribute("stroke-opacity", opacity.toString());
                }

                if (transition.filledCircle) {
                    transition.filledCircle.setAttribute("cx", currentCx.toString());
                    transition.filledCircle.setAttribute("cy", currentCy.toString());
                    transition.filledCircle.setAttribute("r", currentR.toString());
                    transition.filledCircle.setAttribute("transform", `rotate(${rotation} ${currentCx} ${currentCy})`);
                    transition.filledCircle.setAttribute("fill-opacity", (opacity * 0.05).toString());
                }
            });

            // Update Philosophical Text
            const freq1 = (432 + progress * 108).toFixed(1);
            const freq2 = (528 - progress * 156).toFixed(1);
            const energy = (progress * 99.9).toFixed(1);
            const presenceIntensity = Math.max(0, 1 - progress);
            const presenceVal = (presenceIntensity * 100).toFixed(1);

            let awarenessState, becomingState, energyState, presenceState;

            if (progress <= 0.1) {
                awarenessState = `[${freq1}] RESEARCH: DISCOVERY`;
                becomingState = `.${freq2} FIDELITY: LOW`;
                energyState = `{${energy}} INTERACTION: STATIC`;
            } else if (progress <= 0.25) {
                awarenessState = `[${freq1}] SEARCH: SYNTHESIS`;
                becomingState = `.${freq2} FIDELITY: WIREFRAME`;
                energyState = `{${energy}} INTERACTION: TRIGGERED`;
            } else if (progress <= 0.5) {
                awarenessState = `[${freq1}] DESIGN: ITERATION`;
                becomingState = `.${freq2} FIDELITY: MEDIUM`;
                energyState = `{${energy}} INTERACTION: RESPONSIVE`;
            } else if (progress <= 0.75) {
                awarenessState = `[${freq1}] PROTOTYPE: FLOW`;
                becomingState = `.${freq2} FIDELITY: HIGH`;
                energyState = `{${energy}} INTERACTION: DYNAMIC`;
            } else if (progress <= 0.9) {
                awarenessState = `[${freq1}] TEST: VALIDATION`;
                becomingState = `.${freq2} FIDELITY: POLISHED`;
                energyState = `{${energy}} INTERACTION: SEAMLESS`;
            } else {
                awarenessState = `[${freq1}] SYSTEM: DEPLOYED`;
                becomingState = `.${freq2} FIDELITY: PRODUCTION`;
                energyState = `{${energy}} INTERACTION: INTUITIVE`;
            }

            if (presenceIntensity > 0.8) {
                presenceState = `.${presenceVal} HEURISTICS: OPTIMAL`;
            } else if (presenceIntensity > 0.6) {
                presenceState = `.${presenceVal} HEURISTICS: GUIDED`;
            } else if (presenceIntensity > 0.4) {
                presenceState = `.${presenceVal} HEURISTICS: ADAPTIVE`;
            } else if (presenceIntensity > 0.2) {
                presenceState = `.${presenceVal} HEURISTICS: MINIMAL`;
            } else {
                presenceState = `.${presenceVal} HEURISTICS: VOID`;
            }

            if (debugLinesRef.current[0]) debugLinesRef.current[0].textContent = awarenessState;
            if (debugLinesRef.current[1]) debugLinesRef.current[1].textContent = becomingState;
            if (debugLinesRef.current[2]) debugLinesRef.current[2].textContent = energyState;
            if (debugLinesRef.current[3]) debugLinesRef.current[3].textContent = presenceState;

            animationFrame = requestAnimationFrame(updateAnimations);
        }

        updateAnimations();

        return () => {
            cancelAnimationFrame(animationFrame);
            // Clean up dynamic elements
            gridLinesGroup.innerHTML = '';
            circlesOutlineGroup.innerHTML = '';
            circlesFilledGroup.innerHTML = '';
        };

    }, [isLoaded]);

    if (!isLoaded) return null;

    return (
        <div className="fixed inset-0 z-0 pointer-events-none mix-blend-screen opacity-50">
            <svg
                ref={svgRef}
                className="w-full h-full"
                viewBox="0 0 1920 1080"
                preserveAspectRatio="xMidYMid slice"
            >
                <g id="grid-lines"></g>
                <g id="circles-outline"></g>
                <g id="circles-filled">
                    <clipPath id="right-half">
                        <rect x="960" y="0" width="960" height="1080" />
                    </clipPath>
                    <g clipPath="url(#right-half)"></g>
                </g>
            </svg>

            {/* Absolute Text Overlay */}
            <div className="absolute inset-0 w-full h-full px-8 md:px-16 pt-28 pb-12 flex flex-col justify-between mix-blend-normal hidden md:flex">
                {/* Top Row */}
                <div className="flex justify-between w-full">
                    <div className="flex flex-col gap-1">
                        <p className="font-mono text-[10px] md:text-xs text-[#f5f5f5]/60 uppercase tracking-widest text-left">USER</p>
                        <p className="font-mono text-[10px] md:text-xs text-[#f5f5f5]/60 uppercase tracking-widest text-left">ARCHITECTURE</p>
                    </div>

                    <div className="flex flex-col gap-1">
                        <p className="font-mono text-[10px] md:text-xs text-[#f5f5f5]/60 uppercase tracking-widest text-right">INTERACTION</p>
                        <p className="font-mono text-[10px] md:text-xs text-[#f5f5f5]/60 uppercase tracking-widest text-right">FLOWS</p>
                    </div>
                </div>

                {/* Bottom Row */}
                <div className="flex justify-between w-full">
                    <div className="flex flex-col gap-1">
                        <p ref={(el) => { debugLinesRef.current[0] = el; }} className="font-mono text-[10px] text-[#f5f5f5]/60 uppercase tracking-widest text-left">RESEARCH: DISCOVERY</p>
                        <p ref={(el) => { debugLinesRef.current[1] = el; }} className="font-mono text-[10px] text-[#f5f5f5]/60 uppercase tracking-widest text-left">FIDELITY: LOW</p>
                        <p ref={(el) => { debugLinesRef.current[2] = el; }} className="font-mono text-[10px] text-[#f5f5f5]/60 uppercase tracking-widest text-left">INTERACTION: STATIC</p>
                        <p ref={(el) => { debugLinesRef.current[3] = el; }} className="font-mono text-[10px] text-[#f5f5f5]/60 uppercase tracking-widest text-left">HEURISTICS: OPTIMAL</p>
                    </div>

                    <div className="flex flex-col gap-1 justify-end">
                        <p className="font-mono text-[10px] text-[#f5f5f5]/60 uppercase tracking-widest text-right">USABILITY</p>
                        <p className="font-mono text-[10px] text-[#f5f5f5]/60 uppercase tracking-widest text-right">METRICS</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
