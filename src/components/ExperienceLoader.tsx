'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Volume2, VolumeX } from 'lucide-react';

interface ExperienceLoaderProps {
  onComplete: (muted: boolean) => void;
}

export default function ExperienceLoader({ onComplete }: ExperienceLoaderProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const [count, setCount] = useState(0);
  const [isLocalMuted, setIsLocalMuted] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);

  const startClickSound = useRef<HTMLAudioElement | null>(null);
  const preloaderSound = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    startClickSound.current = new Audio('https://assets.codepen.io/7558/preloader-2s-001.mp3');
    preloaderSound.current = new Audio('https://assets.codepen.io/7558/preloader-5s-001.mp3');

    // Disable scrolling while loading
    document.body.style.overflow = 'hidden';

    return () => {
      // Cleanup
      if (preloaderSound.current) {
        preloaderSound.current.pause();
      }
      document.body.style.overflow = '';
    };
  }, []);

  const handleStart = () => {
    setHasStarted(true);

    if (!isLocalMuted && startClickSound.current) {
      startClickSound.current.play().catch(() => { });
    }

    if (containerRef.current) {
      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
          if (containerRef.current) containerRef.current.style.display = 'none';
        }
      });
    }

    if (loaderRef.current) {
      loaderRef.current.style.display = 'flex';
      gsap.fromTo(loaderRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5 });
    }

    if (!isLocalMuted && preloaderSound.current) {
      preloaderSound.current.play().catch(() => { });
    }

    let currentCount = 0;
    const interval = setInterval(() => {
      currentCount += 1;
      setCount(currentCount);

      if (currentCount >= 100) {
        clearInterval(interval);

        // fade out preloader
        gsap.to(loaderRef.current, {
          y: -50,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.inOut',
          delay: 0.5,
          onComplete: () => {
            if (preloaderSound.current) {
              preloaderSound.current.pause();
              preloaderSound.current.currentTime = 0;
            }
            document.body.style.overflow = ''; // allow scroll again
            onComplete(isLocalMuted);
          }
        });
      }
    }, 30); // 30ms * 100 = 3s loading time
  };

  return (
    <>
      <div
        ref={containerRef}
        className="fixed inset-0 z-[2000] flex flex-col items-center justify-center gap-10 bg-[#0a0a0a] text-[#f5f5f5] font-mono text-xs uppercase tracking-widest text-center px-4"
      >
        <div className="flex flex-col items-center gap-6">
          <button
            onClick={() => setIsLocalMuted(!isLocalMuted)}
            className="p-4 rounded-full border border-white/20 text-white/60 hover:text-white hover:border-white/60 hover:bg-white/5 transition-all duration-300"
            aria-label={isLocalMuted ? "Unmute sound" : "Mute sound"}
          >
            {isLocalMuted ? <VolumeX size={24} strokeWidth={1.5} /> : <Volume2 size={24} strokeWidth={1.5} />}
          </button>

          <button
            onClick={handleStart}
            className="px-12 py-4 border border-[#f5f5f5]/30 hover:bg-[#f5f5f5] hover:text-[#0a0a0a] transition-all duration-500 tracking-[0.4em] text-sm"
          >
            ENTER DEVUX
          </button>
        </div>
      </div>

      <div
        ref={loaderRef}
        className="fixed inset-0 z-[1900] hidden flex-col items-center justify-center bg-[#0a0a0a] text-[#f5f5f5] font-mono text-xs uppercase tracking-widest"
      >
        <span>[{count.toString().padStart(3, '0')}]</span>
      </div>
    </>
  );
}
