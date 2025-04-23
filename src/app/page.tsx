import { ButtonType } from "@/libs/types/const";
import { Button } from "./components/globals/button";
import { GPUS } from "./components/homepage/sections/gpus";

export default function Home() {
  return (
    <main>
      <Button label="Label" type={ButtonType.PRIMARY} />
      <Button label="Label" type={ButtonType.SECONDARY} />
      <h2 className="title-h2">Lorem ipsum dolor sit amet</h2>
      <h3 className="title-h3">Lorem ipsum dolor sit amet</h3>
      <GPUS/>
    </main>
  );
}
