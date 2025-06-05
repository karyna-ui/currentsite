"use client"

import "./style.scss"
import { VectorGraphic } from "@/app/components/globals/vector-graphic";
import { ThemeContext } from "@/hooks/ThemeProvider";
import { useContext, useState, useEffect } from "react";

type TypeOptions = "dark" | "light" | "system"

export default function ThemeToggle() {
  const { setTheme, theme } = useContext(ThemeContext);
  const [type, setType] = useState<TypeOptions | null>(theme)

  const getSystemSetting = () => {
    const darkModePreferred = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return darkModePreferred ? "dark" : "light"
  }

  const getTheme = () => {
    return localStorage.getItem("theme") || null
  }

  const toggleTheme = (type: TypeOptions) => {
    setType(type)
    switch (type) {
      case "dark":
      case "light":
        setTheme(type);
        break;

      case "system":
        setTheme(getSystemSetting())
        break;
    }

    localStorage.setItem('theme', type)
  }

  // useEffect(() => {
  //   const storageTheme = getTheme()
  //   if (storageTheme) {
  //     document.documentElement.setAttribute("data-theme", storageTheme);

  //     toggleTheme(storageTheme as TypeOptions)
  //   } 
  // }, [])

  return (
    <div
      className="theme-toggle border-gray"
    >
      <button onClick={() => toggleTheme("system")}>
        <VectorGraphic svg="/images/svgs/system.svg"/>
      </button>
      <button onClick={() => toggleTheme("dark")}>
        <VectorGraphic svg="/images/svgs/dark-icon.svg" />
      </button>
      <button onClick={() => toggleTheme("light")}>
        <VectorGraphic svg="/images/svgs/light-icon.svg" />
      </button>
      <div className={`toggle-handle ${type}`} />
    </div>
  )
}