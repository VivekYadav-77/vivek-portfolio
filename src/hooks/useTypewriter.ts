import { useState, useEffect } from 'react';

export function useRotatingTypewriter(phrases: string[], typingSpeed = 100, deletingSpeed = 50, pauseTime = 2000) {
  const [text, setText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        // Typing forward
        setText(currentPhrase.substring(0, text.length + 1));
        
        // If the word is complete, pause then start deleting
        if (text.length === currentPhrase.length) {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        // Deleting backward
        setText(currentPhrase.substring(0, text.length - 1));
        
        // If word is fully deleted, move to the next phrase
        if (text.length === 0) {
          setIsDeleting(false);
          setPhraseIndex((prevIndex) => (prevIndex + 1) % phrases.length);
        }
      }
    };

    // Calculate the delay based on whether we are typing or deleting
    const currentSpeed = isDeleting ? deletingSpeed : typingSpeed;
    const timer = setTimeout(handleTyping, currentSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseTime]);

  return text;
}