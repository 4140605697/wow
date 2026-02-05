
import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { LrcLine } from '../utils/lrcParser';

interface LyricOverlayProps {
    lines: LrcLine[];
}

export const LyricOverlay: React.FC<LyricOverlayProps> = ({ lines }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const currentTime = frame / fps;

    // Find the current line
    const currentLineIndex = lines.findIndex(
        (line) => currentTime >= line.startTime && currentTime < line.endTime
    );

    const currentLine = lines[currentLineIndex];

    if (!currentLine) {
        return null;
    }

    // Animation: Fade in and slide up
    // Calculate relative time within the line's duration
    const timeSinceStart = currentTime - currentLine.startTime;

    const opacity = interpolate(
        timeSinceStart,
        [0, 0.5, currentLine.endTime - currentLine.startTime - 0.5, currentLine.endTime - currentLine.startTime],
        [0, 1, 1, 0]
    );

    const translateY = interpolate(
        timeSinceStart,
        [0, 0.5],
        [20, 0],
        { extrapolateRight: "clamp" }
    );

    return (
        <div className="absolute inset-x-0 bottom-24 flex flex-col items-center justify-center w-full">
            <div
                className="text-white text-6xl font-bold text-center drop-shadow-lg px-8 py-4 bg-black/30 rounded-xl backdrop-blur-sm"
                style={{
                    opacity,
                    transform: `translateY(${translateY}px)`
                }}
            >
                {currentLine.text}
            </div>
        </div>
    );
};
