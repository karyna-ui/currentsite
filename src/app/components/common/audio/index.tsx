"use client";
import { Blok } from "@/libs/types/const";
import clsx from "clsx";

import { useStoryblokContext } from '@/libs/storyblok/context';
import { storyblokEditable } from '@storyblok/js';
import gsap, { ScrollTrigger } from "gsap/all";
import SplitText from 'gsap/SplitText';
import React, { HTMLAttributes, useEffect, useRef, useState } from "react";
import Tempus from "tempus";
import { Label } from "../../globals/label";
import { VectorGraphic } from "../../globals/vector-graphic";
import { LetterReveal } from "../animations/letter-reveal";
import "./style.scss";

gsap.registerPlugin(ScrollTrigger, SplitText);

interface AudioProps extends HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

interface Chunk {
  type: string
  start: number
  end: number
  startTime: number
  endTime: number
  value: string
}

export function AudioSection({...props }: AudioProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [percentRead, setPercentRead] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const playRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const captionWrapper = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement | null>(null);
  const [speechMarks, setSpeechMarks] = useState<{ chunks: Chunk[]}>({ chunks: []})

  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;


  let progress = 0;

  useEffect(() => {
    fetch("/speechmarks.json")
      .then((res) => res.json())
      .then(json => {
        setSpeechMarks(json)
      });
  }, []);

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
  }, [isMuted]);

  const onPlay = () => {
    setIsPlaying(true);

    if (captionWrapper.current) {
      gsap.set(captionWrapper.current, {
        overflow: 'unset',
        scrollTop: 0
      })
    }

  };

  const onPause = () => {
    setIsPlaying(false);
     if (captionWrapper.current) {
       gsap.set(captionWrapper.current, {
        overflow: 'scroll',
        scrollTop: 0
      })
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const update = () => {
    if (!audioRef.current || !progressRef.current || !captionRef.current || !captionWrapper.current)
      return;

    progress = 100 * (audioRef.current.currentTime / audioRef.current.duration);
    setPercentRead(progress);
    progressRef.current.style.width = `${progress}%`;
    captionRef.current.style.transform = `translateY(${-progress}%)`;
  };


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

  useEffect(() => {
    if (!speechMarks.chunks.length) return
    const splitText = SplitText.create(captionRef.current, {
      type: "words",
      wordsClass: "word",
      reduceWhiteSpace: false,
      tag: "span"
    })
    const words = splitText.words; // array of DOM elements

    // Create a timeline that’s time-scaled to audio duration
    const tl = gsap.timeline({ paused: true });

    speechMarks.chunks.forEach((chunk: Chunk, i: number) => {
      if (chunk.type !== 'word' || !words[i]) return;

      const startSec: number = chunk.startTime / 1000;
      const durationSec = (chunk.endTime - chunk.startTime) / 1000;

      tl.to(words[i], {
        opacity: 1,
        duration: durationSec,
        ease: "none"
      }, startSec);
    });

    // Sync timeline with audio time
    const update = () => {
      tl.time(audioRef.current?.currentTime ?? 0);
    };

    const interval = setInterval(update, 50); // update ~20fps

    return () => clearInterval(interval);
  }, [speechMarks])

  if (!blok) return null

  return (
    <section
      className="audio layout-grid-large"
      style={{
        backgroundImage: `url(${blok.background.filename})`,
      }}
      ref={sectionRef}
      {...props}
      {...storyblokEditable(blok)}
    >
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
                className={clsx("icon volume", { active: !isMuted })}
                ref={volumeRef}
                onClick={() => setIsMuted((val) => !val)}
              >
                <VectorGraphic svg="/images/svgs/audio-volume.svg" />
              </div>
              <div className="bar">
                <audio ref={audioRef} preload="auto" muted={isMuted}>
                  <source src="/output.wav" type="audio/wav" />
                </audio>
                <div ref={progressRef} className="bar__progress">
                  <div className="bar__progress--head" />
                </div>
              </div>
              <p className="caption">{Math.round(percentRead)}% read</p>
            </div>
        
        </div>
        <div className="line" />
        <div className="audio__wrapper__content" ref={captionWrapper}>
          <p
            ref={captionRef}
            className="p-m "
          >
            {/* {speechMarks?.chunks.map((chunk, index) => {
              if (chunk.type === "word") {
                return <span key={index}>{chunk.value} </span>
              }
            })} */}
            {blok.caption.split('\n').map((line: string, i: number) => (
              <React.Fragment key={i}>
                {line}
                <br />
              </React.Fragment>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
