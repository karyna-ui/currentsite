import { ButtonType } from "@/libs/types/const";
import { Button } from "./components/globals/button";

export default function Home() {
  return (
    <main>
      <Button label="Label" type={ButtonType.CYAN} />
      <Button label="Label" type={ButtonType.PURPLE} />
      <Button label="Label" type={ButtonType.WHITE} />
      <Button label="Label" type={ButtonType.OUTLINE_LIGHT} />
      <Button label="Label" type={ButtonType.OUTLINE_DARK} />
    </main>
  );
}
