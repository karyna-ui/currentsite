"use client";
import { CheckCircle2 as CheckCircle2Icon, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function InstanceStatus() {
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const cycle = () => {
      setIsLive(false);
      timer = setTimeout(() => {
        setIsLive(true);
        timer = setTimeout(cycle, 3000); // show live for 3s
      }, 2000); // show loading for 3s
    };

    cycle();
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative flex items-center justify-center h-[450px] w-full">
      {/* Speed marks */}
      <div className="absolute inset-0 flex flex-col justify-center gap-3 px-6 -z-10 pointer-events-none">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-1.5 rounded-full bg-gradient-to-r from-[#5b25d4]/60 to-transparent"
            style={{
              width: `${80 - i * 10}%`,
              marginLeft: `${i * 8}px`,
              animation: `pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite`,
              //   animationDelay: `${i * 0.15}s`,
            }}
          />
        ))}
      </div>

      {/* Card */}
      <div className="w-full max-w-md h-[340px] rounded-xl border border-gray-200 dark:border-white/10 shadow-lg p-8 bg-white/80 dark:bg-[var(--darkgray)] backdrop-blur-md">
        <div className="h-full flex flex-col items-center justify-center text-center">
          <h2 className="text-2xl font-semibold">
            {isLive ? "You're live!" : "Creating Your Instance"}
          </h2>

          <p className="text-gray-500 dark:text-gray-400 mt-2">
            {isLive
              ? "Your instance is ready to use."
              : "Buckle up! 💨 We're deploying your GPUs..."}
          </p>

          <div className="mt-3 flex items-center justify-center">
            {isLive ? (
              <CheckCircle2Icon className="size-10 text-green-700" />
            ) : (
              <Loader2 className="size-10 animate-[spin_0.7s_linear_infinite] text-[#5b25d4]/40" />
            )}
          </div>

          <button
            disabled={!isLive}
            onClick={() => {
              window.open("https://app.hyperbolic.xyz", "_blank");
            }}
            className={`mt-5 w-36 py-1.5 rounded-lg transition flex items-center gap-2 justify-center ${
              isLive
                ? "bg-[#5b25d4] text-white hover:bg-[#4a1fb8] cursor-pointer"
                : "bg-[#5b25d4]/40 text-white/70 cursor-not-allowed"
            }`}
          >
            {isLive ? "View My Instances →" : "Deploying GPUs..."}
          </button>
        </div>
      </div>
    </div>
  );
}
