import { Blok, ButtonType } from "@/libs/types/const";
import { Button } from "../button";
import { Link } from "../link";

type ButtonRenderProps = {
  buttons: Blok[] | undefined;
  small?: boolean;
  tiny?: boolean;
};

export default function ButtonRender({
  buttons,
  small,
  tiny,
}: ButtonRenderProps) {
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
            small={small}
            tiny={tiny}
          />
        );
      })}
    </>
  );
}
