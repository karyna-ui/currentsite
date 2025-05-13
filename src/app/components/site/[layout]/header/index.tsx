"use client"
import { Button } from "@/app/components/globals/button";
import { Logo } from "@/app/components/globals/svg/logo";
import { Menu } from "@/app/components/globals/svg/menu";
import { Blok, ButtonType } from "@/libs/types/const";
import "./style.scss";
import useStoryblokStory from "@/hooks/useStoryblokStory";
import { resolveLink } from '@/utils/resolveLink'
import { A } from "@/app/components/globals/a-div";

export function Header() {

  const { story } = useStoryblokStory({
    slug: "config-new",
  });

  const { nav_pages, button_links } = story?.content ?? {}
  console.log(nav_pages)

  return (
    <header className="header">
      <div className="header__gradient" />
      <div className="layout-block">
        <div>
          <Logo />
        </div>
        <div>
          <div className="actions opacity-100">
            {nav_pages?.map((item: Blok, i: number) => (
              <A key={i} href={resolveLink(item.url)}>{item.text}</A>
            ))}
            {button_links?.map((item: Blok, i: number) => (
              <Button 
                key={i} 
                label={item.link[0].text} 
                type={ButtonType[item.type as keyof typeof ButtonType]} 
                small
                href={resolveLink(item.link[0].url)}
              />
            ))}
            <Menu />
          </div>
          <nav className="header__nav opacity-0 pointer-events-none">
            <div className="menu">
              <Button label="Homepage" type={ButtonType.GRAY} small href="/" />
              {nav_pages?.map((item: Blok, i: number) => (
                <Button
                  key={i}
                  label={item.text}
                  type={ButtonType.GRAY}
                  small
                  href={resolveLink(item.url)}
                />
              ))}
            </div>
            <div>
              <Button
                label="GPU Marketplace"
                type={ButtonType.GRAY}
                icon="/images/svgs/gpu.svg"
                href="/marketplace"
                small
              />
              <Button
                label="GPU Marketplace"
                type={ButtonType.PURPLE}
                icon="/images/svgs/gpu.svg"
                href="/marketplace"
                small
              />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
