import Image from "next/image";
import './style.scss'
import { Button } from "../../globals/button";
import { A } from "../../globals/a-div";
import { Arrow } from "../../globals/svg/arrow";
import { VectorGraphic } from "../../globals/vector-graphic";

export default function ModelsAsset() {
  return (
    <div className="models-asset">
      <div className="top">
        <div className="row-top">
          <img src="/images/placeholders/andrej.png"/>
          <p className="name">Andrej Karphathy, <span className="title">Founding memeber | Open AI</span></p>
        </div>
        <p>“My favorite place to interact with the base models is a company called Hyperbolic.”</p>
        <div className="row">
          <A href="https://studiofreight.com">Watch Video<Arrow/></A>
          <span className="date">Feb 2025</span>
        </div>
      </div>
      <div className="bottom">
        <div className="img-wrapper">
          <img src="/images/placeholders/llamas.png" alt="llamas"/>
        </div>
        <div className="bottom-content">
          <span className="filename">Llama-3.1-405B-BASE</span>
          <p>
            Still the <span>SOTA base completion model</span> but better because it’s <span>BF16</span>.
          </p>
          <div className="row-top">
            <span>LLM</span>
            <span>BF16</span>
            <span>Popular</span>
          </div>
        </div>
      </div>
    </div>
  )
}