"use client";
import { createContext, useEffect, useState } from "react";

const LetterRevealContext = createContext<{
  isRevealed: boolean;
  setIsRevealed: (isRevealed: boolean) => void;
}>({
  isRevealed: false,
  setIsRevealed: () => {},
});

export function LetterReveal({ children }: { children: React.ReactNode }) {
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    console.log(children);
  }, []);

  return (
    <LetterRevealContext.Provider
      value={{ isRevealed: false, setIsRevealed: () => {} }}
    >
      <div>{children}</div>
    </LetterRevealContext.Provider>
  );
}

