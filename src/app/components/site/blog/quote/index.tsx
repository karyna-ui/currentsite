import { Blok } from "@/libs/types/const"
import "./style.scss"

type Props = {
  blok: Blok
}

export default function Quote({ blok }: Props) {

  console.log(blok)

  return (
    <div className="quote-wrapper">
      <p className="quote">"{blok.quote}"</p>
      <div className="row">
        <span>{blok.author}</span>
        <span>{blok.author_info}</span>
      </div>
    </div>
  )
}