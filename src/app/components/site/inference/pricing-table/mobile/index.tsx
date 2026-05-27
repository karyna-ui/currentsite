"use client";
import { TitleBlok } from "@/app/components/common/title-blok";
import ButtonRender from "@/app/components/globals/button-render";
import { Label } from "@/app/components/globals/label";
import { Blok } from "@/libs/types/const";
import "./style.scss";
import gsap from "gsap/all";
import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

type Props = {
  blok: Blok;
};

const Check = () => {
  return <img src="/images/svgs/check.svg" />;
};

const X = () => {
  return <img src="/images/svgs/x.svg" />;
};

export default function Mobile({ blok }: Props) {
  const tierTitles = useRef<(HTMLDivElement | null | undefined)[]>([])
  const titleInner = useRef<HTMLDivElement>(null)
  const titleTrack = useRef<HTMLDivElement | null>(null)
  const tierTrack = useRef<HTMLDivElement | null>(null)
  const tierInner = useRef<HTMLDivElement | null>(null)

  const calcPadding = () => {
    if (!tierTitles.current) return
    const paddingLeft = (window.innerWidth - (tierTitles.current[0]?.clientWidth ?? 0)) / 2
    const paddingRight = (window.innerWidth - (tierTitles.current[2]?.clientWidth ?? 0)) / 2

    gsap.set(titleInner.current, {
      paddingLeft,
      paddingRight
    })
  }

  useEffect(() => {
    if (!tierTrack.current || !titleTrack.current) return;
    calcPadding()

    const fromScrollWidth = tierTrack.current.scrollWidth - tierTrack.current.clientWidth;
    const toScrollWidth = titleTrack.current.scrollWidth - titleTrack.current.clientWidth;

    gsap.timeline({
      scrollTrigger: {
        trigger: tierInner.current,
        scroller: tierTrack.current,
        start: "left left",
        end: () => `+=${fromScrollWidth}`,
        scrub: true,
        horizontal: true,
        onUpdate: (self) => {
          if (!titleTrack.current) return
          const progress = self.progress;
          const newScrollLeft = toScrollWidth * progress;
          titleTrack.current.scrollLeft = newScrollLeft;
        },
      }
    })
  }, [])

  return (
    <section className="pricing-table">
      <TitleBlok
        centered
        eyebrow={blok.eyebrow}
        title={blok.title}
        text={blok.text}
      />
      <div className="title-track" ref={titleTrack}>
        <div ref={titleInner} className="title-inner">
          {blok.tiers.map((item: Blok, i: number) => ( 
            <div className="tier-title" key={i} ref={(el) => {
              tierTitles.current[i] = el
            }}>
              {item.title}
            </div>
          ))}
        </div>
      </div>
      <div className="tier-track" ref={tierTrack}>
        <div className="tier-inner" ref={tierInner}>
          

          {blok.tiers.map((item: Blok, i: number) => ( 
            <div className="tier-wrapper" key={i}>
            
            {/* <div className="tier-title" key={i} onClick={() => setActive(i)}>
              {item.title}
            </div>
             */}
        
            <div className="tier" >
              <ul className="tier-list border-gray">
                <li className="border-gray">
                  <Label readonly>rate limit</Label>
                  <span>{item.rate_limit}</span>
                </li>
                <li className="border-gray">
                  <Label readonly>ip address limit</Label>
                  <span>{item.ip_address_limit}</span>
                </li>
                <li className="border-gray">
                  <Label readonly>access to ai models</Label>
                  <span>{item.access_to_ai_models}</span>
                </li>
                <li className="border-gray">
                  <Label readonly>pricing model</Label>
                  <span>{item.pricing_model}</span>
                </li>
                <li className="border-gray">
                  <Label readonly>dedicated support</Label>
                  <span>
                    {item.dedicated_support ? item.dedicated_support : <X />}
                  </span>
                </li>
                <li className="border-gray">
                  <Label readonly>dedicated instances</Label>
                  <span>{item.dedicated_instances ? <Check /> : <X />}</span>
                </li>
                <li className="border-gray">
                  <Label readonly>fine-tuning services</Label>
                  <span>{item.fine_tuning_services ? <Check /> : <X />}</span>
                </li>
                <li className="border-gray">
                  <Label readonly>full control over your data</Label>
                  <span>{item.full_control_over_data ? <Check /> : <X />}</span>
                </li>
              </ul>
              <ButtonRender buttons={item.button} />
            </div>
         
          </div>))}
        </div>
      </div>
   
    </section>
  );
}
