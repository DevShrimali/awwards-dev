'use client';

import React, { useEffect, useRef } from 'react';

interface CenterCircleProps {
    isLoaded: boolean;
}

export default function CenterCircle({ isLoaded }: CenterCircleProps) {
    const circleRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!isLoaded || !circleRef.current) return;

        let animationFrame: number;

        const updateAnimations = () => {
            if (!circleRef.current) return;

            const scrollY = window.scrollY;
            const maxScroll = Math.max(1, document.body.scrollHeight - window.innerHeight);
            const progress = Math.min(scrollY / maxScroll, 1);

            const scale = 1 + progress * 1.8;
            const shadowSize = progress * 150;
            const shadowSpread = progress * 35;
            const shadowOpacity = progress;

            circleRef.current.style.transform = `scale(${scale})`;
            circleRef.current.style.boxShadow = `0 0 ${shadowSize}px ${shadowSpread}px rgba(255, 255, 0, ${shadowOpacity})`;

            animationFrame = requestAnimationFrame(updateAnimations);
        };

        updateAnimations();

        return () => {
            cancelAnimationFrame(animationFrame);
        };
    }, [isLoaded]);

    if (!isLoaded) return null;

    return (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center z-[60] pointer-events-none">
            <div className="flex items-center justify-center">
                <div
                    ref={circleRef}
                    className="w-[80px] h-[80px] border border-white/20 rounded-full bg-transparent"
                    style={{ transformOrigin: 'center center' }}
                />
            </div>
        </div>
    );
}
