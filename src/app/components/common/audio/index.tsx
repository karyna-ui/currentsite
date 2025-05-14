"use client";
import { Blok } from "@/libs/types/const";
import clsx from "clsx";

import React, { HTMLAttributes, useEffect, useRef, useState } from "react";
import Tempus from "tempus";
import { Label } from "../../globals/label";
import { VectorGraphic } from "../../globals/vector-graphic";
import { LetterReveal } from "../animations/letter-reveal";
import "./style.scss";

interface AudioProps extends HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  blok: Blok;
}

export function Audio({ blok, ...props }: AudioProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [percentRead, setPercentRead] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const playRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  let progress = 0;

  const play = () => {
    if (!audioRef.current) return;
    if (!isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  };

  const mute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (!audioRef.current) return;
    if (nextMuted) {
      audioRef.current.muted = true;
    } else {
      audioRef.current.muted = false;
    }
  };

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
    if (!audioRef.current) return;

    const audio = audioRef.current;
    setIsMuted(false);

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    const callback = Tempus.add(update, { priority: 10 });

    return () => {
      callback?.();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, [update]);

  return (
    <section className="audio  layout-grid-large" {...props}>
      <div className="audio__wrapper layout-grid-inner">
        <div className="audio__wrapper__media">
          <Label fixed>{blok.eyebrow}</Label>
          <p className="t-h2">
            <LetterReveal trigger>
              <span>{blok.title}</span>
            </LetterReveal>
          </p>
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
              className={clsx("icon volume", { active: isMuted })}
              ref={volumeRef}
              onClick={mute}
            >
              <VectorGraphic svg="/images/svgs/audio-volume.svg" />
            </div>
            <div className="bar">
              <audio ref={audioRef} preload="auto">
                <source src={blok.audio_file.filename} type="audio/mpeg" />
              </audio>
              <div ref={progressRef} className="bar__progress">
                <div className="bar__progress--head" />
              </div>
            </div>
            <p className="caption">{percentRead.toFixed(1)}% read</p>
          </div>
        </div>
        <div className="audio__wrapper__content">
          <p
            ref={captionRef}
            className="p-m"
            dangerouslySetInnerHTML={{
              __html: blok.caption.replace(/\n/g, "<br/>") || "",
            }}
          />
        </div>
      </div>
    </section>
  );
}
