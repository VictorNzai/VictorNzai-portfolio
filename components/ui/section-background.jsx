"use client"
import React, { useRef } from 'react';
import Image from 'next/image';
import { useInView } from 'framer-motion';
import { cn } from '@/lib/utils';

// Full-bleed background for a section. Its parent needs `relative isolate`.
// Edges fade into the page colour (#0a0a0a, set on body in globals.css) so sections don't show seams.
// `video` only starts downloading when the section is near the viewport, and is
// skipped entirely for visitors who prefer reduced motion (the poster image shows instead).
const SectionBackground = ({ src, video, opacity = 'opacity-60', className, fadeClassName, priority = false }) => {
    const ref = useRef(null);
    const isNear = useInView(ref, { once: true, margin: '300px' });

    return (
        <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <Image src={src} alt="" fill sizes="100vw" priority={priority} className={cn('object-cover', opacity, className)} />
            {video && isNear && (
                <video
                    src={video}
                    poster={src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className={cn('absolute inset-0 h-full w-full object-cover motion-reduce:hidden', opacity, className)}
                />
            )}
            <div className={cn('absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]', fadeClassName)} />
        </div>
    );
};

export default SectionBackground;
