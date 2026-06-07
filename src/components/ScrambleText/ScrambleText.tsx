"use client";

import React, { useState, useEffect, useRef } from "react";

const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;':,./<>?";

interface ScrambleTextProps {
  text: string;
  className?: string;
  duration?: number;
}

export default function ScrambleText({ text, className = "", duration = 1000 }: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef<number | NodeJS.Timeout | null>(null);

  useEffect(() => {
    let frame = 0;
    const totalFrames = Math.floor(duration / 30); // ~30ms per frame

    const scramble = () => {
      let output = "";
      let complete = true;

      for (let i = 0; i < text.length; i++) {
        // Space should stay space
        if (text[i] === " ") {
          output += " ";
          continue;
        }

        // Determine if this character should be unscrambled yet
        // The further into the string, the later it unscrambles
        const threshold = (totalFrames / text.length) * i;

        if (frame >= threshold + Math.random() * 5) {
          output += text[i];
        } else {
          output += CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
          complete = false;
        }
      }

      setDisplayText(output);
      frame++;

      if (complete) {
        if (intervalRef.current) clearInterval(intervalRef.current as any);
      }
    };

    if (intervalRef.current) clearInterval(intervalRef.current as any);
    intervalRef.current = setInterval(scramble, 30);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current as any);
    };
  }, [text, duration]);

  return <span className={className}>{displayText}</span>;
}
