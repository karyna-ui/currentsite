"use client"

import { ButtonType } from "@/libs/types/const";
import { Button } from "./components/globals/button";
import '@/styles/not-found.scss'
import { GLBackground } from "@/app/components/three/background";

interface ErrorPageProps {
  error: Error
}

export default function NotFound({ error }: ErrorPageProps) {
  return (
    <main className="error">
      <GLBackground />
      
      <h1>500</h1>
      <p className="p-m">{error.message || "An unexpected error occurred"}</p>
      <Button
        label="Return Home"
        type={ButtonType.PURPLE}
        href="/"
      />
    </main>
  )
}