import { A } from "@/app/components/globals/a-div";
import { Mic } from "@/app/components/globals/svg/mic";
import Image from "next/image";
import "./style.scss";

export function HomeFaq() {
  return (
    <section className="home-faq">
      <div className="layout-grid-large">
        <div className="home-faq__media">
          <Image
            src="/images/placeholders/faq.webp"
            alt="FAQ"
            width={1920}
            height={810}
          />

          <div className="home-faq__media--title">
            <p className="h1">Have questions?</p>
            <p className="p-n">Ask our AI agent and you will get answers.</p>
          </div>

          <div className="home-faq__media--mic">
            <Mic />
          </div>

          <div className="home-faq__media--actions">
            <label>ask me about</label>
            <div className="item__holder">
              <div className="item__holder--list">
                <A href="/">
                  <span>Getting started</span>
                </A>
                <A href="/">
                  <span>Technical requirements</span>
                </A>
                <A href="/">
                  <span>Payment and billing</span>
                </A>
                <A href="/">
                  <span>GPUs available</span>
                </A>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
