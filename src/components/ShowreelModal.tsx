'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX, X } from 'lucide-react';
import { useSmoothScroll } from './SmoothScrollProvider';

interface ShowreelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ShowreelModal({ isOpen, onClose }: ShowreelModalProps) {
  const [muted, setMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { setLocked } = useSmoothScroll();

  useEffect(() => {
    setLocked(isOpen);
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      setLocked(false);
    };
  }, [isOpen, onClose, setLocked]);

  useEffect(() => {
    if (isOpen && videoRef.current) {
      videoRef.current.muted = muted;
      videoRef.current.play().catch(() => {
        if (videoRef.current) {
          videoRef.current.muted = true;
          setMuted(true);
          videoRef.current.play().catch(() => {});
        }
      });
    }
  }, [isOpen, muted]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#08111F]/96 backdrop-blur-md p-6 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label="Destiny Advertising Showreel"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="mx-auto flex w-full max-w-[1380px] items-center justify-between text-[#F5F4EF]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-xs tracking-wide text-[#94A0B2]">
              Destiny Advertising — Studio Showreel
            </span>

            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setMuted((prev) => !prev)}
                className="inline-flex items-center gap-2 text-xs text-[#F5F4EF]/80 hover:text-[#C99E38] transition-colors"
              >
                {muted ? (
                  <>
                    <VolumeX className="h-4 w-4" />
                    <span>Unmute</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" />
                    <span>Sound on</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F4EF] hover:text-[#C99E38] transition-colors"
              >
                <span>Close</span>
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Fullscreen Cinema Video */}
          <motion.div
            initial={{ scale: 0.97, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="mx-auto my-auto w-full max-w-[1200px] aspect-video bg-[#050B14] overflow-hidden shadow-2xl"
          >
            <video
              ref={videoRef}
              src="/showreel.mp4"
              controls
              autoPlay
              playsInline
              muted={muted}
              className="h-full w-full object-contain"
            />
          </motion.div>

          <div className="mx-auto w-full max-w-[1380px] text-xs text-[#94A0B2]">
            Nairobi, Kenya — Strategy, Media &amp; Experiential
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
