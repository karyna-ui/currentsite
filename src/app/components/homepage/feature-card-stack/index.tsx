"use client"
import './style.scss'
import Image from "next/image"

type FeatureCardStackProps = {
  length: number
  index: number
}

export function FeatureCardStack({
  length,
  index,
}: FeatureCardStackProps) {

  const isDesktop = window.innerWidth > 800

  return (
    <div className="feature-card-stack">
      <span>{index + 1}/{length}</span>
      <div className="content">
        <h3 className="title-h3">No sales calls, start now</h3>
        <p>Deploy in under a minute. Launch and manage instances via a clean, intuitive dashboard with zero sales calls, forms, or wait time.</p>
      </div>
      <div className="image-wrapper">
        <Image
          src={'/'}
          width={isDesktop ? 657 : 343}
          height={isDesktop ? 532 : 204}
          alt=""
        />
      </div>
    </div>
  )
}