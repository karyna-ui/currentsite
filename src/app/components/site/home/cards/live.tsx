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
      }, 3000); // show loading for 3s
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
            className="h-2 rounded-full bg-gradient-to-r from-[#5b25d4]/60 to-transparent animate-pulse"
            style={{
              width: `${80 - i * 10}%`,
              marginLeft: `${i * 8}px`,
            }}
          />
        ))}
      </div>

      {/* Card */}
      <div className="w-full max-w-md h-[380px] rounded-xl border border-gray-200 dark:border-white/10 shadow-lg p-8 bg-white/80 dark:bg-[var(--darkgray)] backdrop-blur-md">
        <div className="h-full flex flex-col items-center justify-center text-center">
          <h2 className="text-2xl font-semibold">
            {!isLive ? "Creating Your Instance" : "You're live!"}
          </h2>

          <p className="text-gray-500 dark:text-gray-400 mt-3">
            {!isLive
              ? "Buckle up! We're deploying your instance..."
              : "Your instance is ready to use."}
          </p>

          <div className="mt-4 flex items-center justify-center">
            {!isLive ? (
              <Loader2 className="size-10 animate-spin text-[#5b25d4]" />
            ) : (
              <CheckCircle2Icon className="size-10 text-green-700" />
            )}
          </div>

          <button
            disabled={!isLive}
            onClick={() => {
              window.open("https://app.hyperbolic.xyz", "_blank");
            }}
            className={`mt-6 px-6 py-1 rounded-lg transition w-38 ${
              !isLive
                ? "bg-gray-400 text-white cursor-not-allowed opacity-60"
                : "bg-[#5b25d4] text-white hover:bg-[#4a1fb8] cursor-pointer"
            }`}
          >
            {!isLive ? "Deploying..." : "View My Instances →"}
          </button>
        </div>
      </div>
    </div>
  );
}
