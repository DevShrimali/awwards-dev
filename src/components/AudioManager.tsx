'use client';

import { useEffect, useRef } from 'react';

interface AudioManagerProps {
    isLoaded: boolean;
    isMuted: boolean;
}

export default function AudioManager({ isLoaded, isMuted }: AudioManagerProps) {
    const bgMusic = useRef<HTMLAudioElement | null>(null);
    const scrollSound1 = useRef<HTMLAudioElement | null>(null);
    const scrollSound2 = useRef<HTMLAudioElement | null>(null);
    const scrollSound3 = useRef<HTMLAudioElement | null>(null);
    const currentSection = useRef(1);
    const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        if (!isLoaded) return;

        bgMusic.current = new Audio('https://assets.codepen.io/7558/lxstnght-night-angel.mp3');
        bgMusic.current.loop = true;
        bgMusic.current.volume = 0.5;

        scrollSound1.current = new Audio('https://assets.codepen.io/7558/glitch-fx-001.mp3');
        scrollSound2.current = new Audio('https://assets.codepen.io/7558/glitch-fx-001.mp3');
        scrollSound3.current = new Audio('https://assets.codepen.io/7558/glitch-fx-001.mp3');

        [scrollSound1.current, scrollSound2.current, scrollSound3.current].forEach(s => {
            if (s) s.loop = true;
        });

        // Start background music
        setTimeout(() => {
            if (bgMusic.current) {
                bgMusic.current.play().catch(() => { });
            }
        }, 500);

        const stopAllScrollSounds = () => {
            [scrollSound1.current, scrollSound2.current, scrollSound3.current].forEach((sound) => {
                if (sound && !sound.paused) {
                    sound.pause();
                    sound.currentTime = 0;
                }
            });
        };

        const handleScroll = () => {
            const scrollY = window.scrollY;
            const sectionHeight = window.innerHeight * 2;

            let newSection = 1;
            if (scrollY < sectionHeight) newSection = 1;
            else if (scrollY < sectionHeight * 2) newSection = 2;
            else newSection = 3;

            if (newSection !== currentSection.current) {
                stopAllScrollSounds();
                currentSection.current = newSection;
            }

            let currentSound = null;
            if (currentSection.current === 1) currentSound = scrollSound1.current;
            if (currentSection.current === 2) currentSound = scrollSound2.current;
            if (currentSection.current === 3) currentSound = scrollSound3.current;

            if (currentSound && currentSound.paused) {
                currentSound.currentTime = 0;
                currentSound.volume = 0.2; // Keep scroll effects subtle
                currentSound.play().catch(() => { });
            }

            if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

            scrollTimeout.current = setTimeout(() => {
                stopAllScrollSounds();
            }, 150);
        };

        // Use a slightly throttled or passive listener for better performance
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (bgMusic.current) {
                bgMusic.current.pause();
            }
            stopAllScrollSounds();
            if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
        };
    }, [isLoaded]);

    // Handle mute toggle
    useEffect(() => {
        if (!isLoaded) return;

        const allSounds = [
            bgMusic.current,
            scrollSound1.current,
            scrollSound2.current,
            scrollSound3.current
        ];

        allSounds.forEach(sound => {
            if (sound) {
                sound.muted = isMuted;
            }
        });
    }, [isMuted, isLoaded]);

    return null; // This component handles side-effects only, renders nothing
}
