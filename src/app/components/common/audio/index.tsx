"use client";
import { Blok } from "@/libs/types/const";
import clsx from "clsx";

import gsap, { ScrollTrigger } from "gsap/all";
import React, { HTMLAttributes, useEffect, useRef, useState } from "react";
import Tempus from "tempus";
import { Label } from "../../globals/label";
import { VectorGraphic } from "../../globals/vector-graphic";
import { LetterReveal } from "../animations/letter-reveal";
import "./style.scss";

gsap.registerPlugin(ScrollTrigger);

interface AudioProps extends HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  blok: Blok;
}

export function AudioSection({ blok, ...props }: AudioProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [percentRead, setPercentRead] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const playRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const [audio, setAudio] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  let progress = 0;

  const generateAudio = async (text: string) => {
    setLoading(true);
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, voice: blok.ai_voice }),
    });

    if (!res.ok) {
      console.error("TTS failed");
      return;
    }

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    setAudio(url);
  };

  const play = () => {
    if (!audioRef.current) return;
    if (!isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted, audio]);

  const onPlay = () => {
    setIsPlaying(true);
  };

  const onPause = () => {
    setIsPlaying(false);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const update = () => {
    if (!audioRef.current || !progressRef.current || !captionRef.current)
      return;

    progress = 100 * (audioRef.current.currentTime / audioRef.current.duration);
    setPercentRead(progress);
    progressRef.current.style.width = `${progress}%`;
    captionRef.current.style.transform = `translateY(${-progress}%)`;
  };

  useEffect(() => {
    if (!audio) {
      generateAudio(blok.caption);
    } else {
      setLoading(false);
    }
  }, [audio]);

  useEffect(() => {
    if (!audioRef.current) return;

    const audio = audioRef.current;

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    const callback = Tempus.add(update, { priority: 10 });

    return () => {
      callback?.();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, [update]);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    tl.fromTo(
      sectionRef.current,
      {
        backgroundPosition: "50% 0%",
      },
      {
        backgroundPosition: "50% 100%",
      }
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      className="audio layout-grid-large"
      style={{
        backgroundImage: `url(${blok.background.filename})`,
      }}
      ref={sectionRef}
      {...props}
    >
      <div className="audio__wrapper layout-grid-inner">
        <div className="audio__wrapper__media">
          <Label fixed>{blok.eyebrow}</Label>
          <p className="t-h2">
            <LetterReveal trigger>
              <span>{blok.title}</span>
            </LetterReveal>
          </p>
          {!loading && (
            <div className="audio__wrapper__actions">
              <div
                className={clsx("icon play", { active: isPlaying })}
                ref={playRef}
                onClick={play}
              >
                <VectorGraphic
                  svg={
                    isPlaying
                      ? "/images/svgs/audio-pause.svg"
                      : "/images/svgs/audio-play.svg"
                  }
                />
              </div>
              <div
                className={clsx("icon volume", { active: !isMuted })}
                ref={volumeRef}
                onClick={() => setIsMuted((val) => !val)}
              >
                <VectorGraphic svg="/images/svgs/audio-volume.svg" />
              </div>
              <div className="bar">
                <audio ref={audioRef} preload="auto" muted={isMuted}>
                  {audio && <source src={audio} type="audio/ogg; codecs=opus" />}
                </audio>
                <div ref={progressRef} className="bar__progress">
                  <div className="bar__progress--head" />
                </div>
              </div>
              <p className="caption">{Math.round(percentRead)}% read</p>
            </div>
          )}
          {loading && <p className="animate-pulse">Loading...</p>}
        </div>
        <div className="line" />
        <div className="audio__wrapper__content">
          <p
            ref={captionRef}
            className="p-m "
            dangerouslySetInnerHTML={{
              __html: blok.caption.replace(/\n/g, "<br/>") || "",
            }}
          />
        </div>
      </div>
    </section>
  );
}
