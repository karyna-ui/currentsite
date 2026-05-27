"use client"

import "./style.scss"
import { VectorGraphic } from "@/app/components/globals/vector-graphic";
import { ThemeContext } from "@/hooks/ThemeProvider";
import { useContext } from "react";


export default function ThemeToggle() {
  const { setType, type } = useContext(ThemeContext);

  return (
    <div
      className="theme-toggle border-gray"
    >
      <button onClick={() => setType("system")} className={type === "system" ? "active" : ""}>
        <VectorGraphic svg="/images/svgs/system.svg"/>
      </button>
      <button onClick={() => setType("dark")} className={type === "dark" ? "active" : ""}>
        <VectorGraphic svg="/images/svgs/dark-icon.svg" />
      </button>
      <button onClick={() => setType("light")} className={type === "light" ? "active" : ""}>
        <VectorGraphic svg="/images/svgs/light-icon.svg" />
      </button>
    </div>
  )
}