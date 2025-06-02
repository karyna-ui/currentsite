import { ButtonType } from "@/libs/types/const";
import { Button } from "./components/globals/button";
import '@/styles/not-found.scss'
import { GLBackground } from "@/app/components/three/background";

export default function NotFound({}) {
  return (
    <main className="not-found">
      <GLBackground />
      
      <h1>404</h1>
      <p className="p-m">Sorry, we couldn&apos;t find the page you were looking for.</p>
      <Button
        label="Return Home"
        type={ButtonType.PURPLE}
        href="/"
      />
    </main>
  )
}