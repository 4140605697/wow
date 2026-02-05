
export interface LrcLine {
  id: number;
  startTime: number; // in seconds
  endTime: number; // in seconds
  text: string;
}

export const parseLrc = (lrcContent: string): LrcLine[] => {
  const lines = lrcContent.split('\n');
  const regex = /^\[(\d{2}):(\d{2})\.(\d{2})\](.*)$/;
  
  const parsedLines: { time: number; text: string }[] = [];

  for (const line of lines) {
    const match = line.match(regex);
    if (match) {
      const minutes = parseInt(match[1], 10);
      const seconds = parseInt(match[2], 10);
      const centiseconds = parseInt(match[3], 10);
      const text = match[4].trim();
      
      const timeInSeconds = minutes * 60 + seconds + centiseconds / 100;
      parsedLines.push({ time: timeInSeconds, text });
    }
  }

  // Sort by time just in case
  parsedLines.sort((a, b) => a.time - b.time);

  // Convert to LrcLine with duration
  const result: LrcLine[] = parsedLines.map((item, index) => {
    const nextItem = parsedLines[index + 1];
    // Default duration of 3 seconds for the last line if unknown
    const endTime = nextItem ? nextItem.time : item.time + 3; 
    
    return {
      id: index,
      startTime: item.time,
      endTime: endTime,
      text: item.text,
    };
  });

  return result;
};
