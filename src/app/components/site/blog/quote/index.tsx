import { Blok } from "@/libs/types/const"
import "./style.scss"

type Props = {
  blok: Blok
}

export default function Quote({ blok }: Props) {

  return (
    <div className="quote-wrapper">
      <p className="quote">&quot;{blok.quote}&quot;</p>
      <div className="row">
        <span>{blok.author}</span>
        <span>{blok.author_info}</span>
      </div>
    </div>
  )
}