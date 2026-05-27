import type { Except } from "type-fest";


export const ENABLE_CHARACTER_COLORS = true;

export const characterSlugs = ["rolypoly", "chainyoda"] as const;
export type CharacterSlug = (typeof characterSlugs)[number];

export type CharacterTheme<TCharacterSlug extends CharacterSlug = CharacterSlug> = {
  slug: TCharacterSlug;
  name: string;
};

type CharacterThemeDictionary<Keys extends string> = {
  [K in Keys]: Except<CharacterTheme, "slug"> & { slug: K };
};

export const characterClientConfigDictionary: CharacterThemeDictionary<CharacterSlug> = {
  rolypoly: {
    slug: "rolypoly",
    name: "RolyPoly",
  },
  chainyoda: {
    slug: "chainyoda",
    name: "chainyoda",
  },
};