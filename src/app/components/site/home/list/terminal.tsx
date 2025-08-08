"use client";
import React from "react";

type Step =
  | { type: "cmd"; text: string }
  | { type: "out"; text: string; typeOutMsPerChar?: number }
  | { type: "pause"; ms: number };

type Props = {
  steps: Step[];
  prompt?: string;
  typingMsPerChar?: number;
  startOnVisible?: boolean;
  className?: string;
};

export default function FakeTerminal({
  steps,
  prompt = "$",
  typingMsPerChar = 24,
  startOnVisible = true,
  className = "",
}: Props) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [started, setStarted] = React.useState(startOnVisible ? false : true);
  const [lines, setLines] = React.useState<string[]>([]);
  const [currentLine, setCurrentLine] = React.useState<string>("");
  const [isTyping, setIsTyping] = React.useState(false);

  React.useEffect(() => {
    if (!startOnVisible) return;
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [startOnVisible]);

  React.useEffect(() => {
    if (!started) return;

    let cancelled = false;

    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

    async function printOutput(text: string, msPerChar?: number) {
      if (!msPerChar || msPerChar <= 0) {
        setLines((l) => [...l, text]);
        await sleep(200);
        return;
      }
      let typed = "";
      setLines((l) => [...l, ""]);
      for (const ch of text) {
        if (cancelled) return;
        typed += ch;
        setLines((l) => {
          const copy = [...l];
          copy[copy.length - 1] = typed;
          return copy;
        });
        await sleep(msPerChar);
      }
      await sleep(150);
    }

    async function runSequence(seq: Step[]) {
      for (const step of seq) {
        if (cancelled) return;

        if (step.type === "pause") {
          await sleep(step.ms);
        }
        if (step.type === "out") {
          await printOutput(step.text, step.typeOutMsPerChar);
        }
        if (step.type === "cmd") {
          setIsTyping(true);
          setCurrentLine(`${prompt} `);
          await sleep(100);

          let typed = `${prompt} `;
          for (const ch of step.text) {
            if (cancelled) return;
            typed += ch;
            setCurrentLine(typed);
            await sleep(typingMsPerChar);
          }
          setLines((l) => [...l, typed]);
          setCurrentLine("");
          setIsTyping(false);
        }
      }
    }

    async function loop() {
      while (!cancelled) {
        setLines([]);
        setCurrentLine("");
        await runSequence(steps);
        await sleep(1000); // wait before restarting
      }
    }

    loop();

    return () => {
      cancelled = true;
    };
  }, [started, steps, prompt, typingMsPerChar]);

  return (
    <div ref={containerRef} className={`${className} w-full max-w-[600px]`}>
      <div className="rounded-xl overflow-hidden shadow-lg dark:shadow-[0_12px_30px_rgba(0,0,0,0.4)] bg-white dark:bg-[#1a1f2e] border border-gray-200 dark:border-white/[0.08] font-mono text-sm">
        <div className="flex items-center px-3 py-1 bg-gradient-to-b from-gray-100 to-white dark:from-[#242b3d] dark:to-[#1a1f2e] border-b border-gray-200 dark:border-white/[0.06] relative">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 text-gray-500 dark:text-white/60 text-[10px]">
            Hyperbolic
          </div>
        </div>
        <div className="p-4 bg-gray-50 dark:bg-[#0d1117] text-gray-800 dark:text-[#58a6ff] h-[320px] leading-relaxed overflow-hidden">
          {lines.map((line, i) => (
            <div key={i} className="block text-sm font-mono">
              {line}
            </div>
          ))}
          {isTyping && currentLine && (
            <div className="block text-sm font-mono">
              {currentLine}
              <span className="inline-block w-1 h-2 bg-gray-800 dark:bg-[#58a6ff] animate-pulse ml-1" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
