
import { AbsoluteFill, staticFile, Video } from 'remotion';
import { LyricOverlay } from './LyricOverlay';
import { lrcContent } from './lyricsData';
import { parseLrc } from '../utils/lrcParser';
import { useMemo } from 'react';

export const LyricVideoComp = () => {
    const parsedLyrics = useMemo(() => parseLrc(lrcContent), []);

    return (
        <AbsoluteFill>
            <Video src={staticFile('iminlove.mp4')} />
            <LyricOverlay lines={parsedLyrics} />
        </AbsoluteFill>
    );
};
