import { Blok } from "@/libs/types/const"
import "./style.scss"
import StoryblokMedia from "@/app/components/globals/storyblok-media"

type Props = {
  blok: Blok
}

export default function FullBleedMedia({ blok }: Props) {

  return (
    <div className="fullBleedMedia">
      <div className="columns">
        {blok.column?.map((column: Blok) => (
          <StoryblokMedia
            blok={column}
            key={column._uid}
          />
        ))}
      </div>

      <p className="caption">{blok.caption}</p>
    </div>
  )
}
