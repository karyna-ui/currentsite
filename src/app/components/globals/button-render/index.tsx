import { Blok } from "@/libs/types/const"
import { Button } from "../button"
import { Link } from "../link"
import { ButtonType } from "@/libs/types/const"

type ButtonRenderProps = {
  buttons: Blok[] | undefined
}

export default function ButtonRender({ buttons }: ButtonRenderProps) {
  return (
    <>
      {buttons?.map((item: Blok, index: number) => {
        if (item.type === "link") {
          return (
            <Link key={index} href={item.link[0].url.url}>
              {item.link[0].text}
            </Link>
          );
        }
        return (
          <Button
            key={index}
            href={item.link[0].url.url}
            label={item.link[0].text}
            type={ButtonType[item.type as keyof typeof ButtonType]}
          />
        );
      })}
    </>
  )
}