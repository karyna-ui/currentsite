"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  Dispatch,
  SetStateAction,
} from "react";

type Theme = "light" | "dark" | "system";

interface ThemeContextType {
  theme: Theme;
  type: Theme;
  setTheme: Dispatch<SetStateAction<Theme>>;
  setType: Dispatch<SetStateAction<Theme>>;
}

export const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  type: "system",
  setTheme: () => {},
  setType: () => {},
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<Theme>("dark");
  const [type, setType] = useState<Theme>("system");

  const hasMounted = useRef(false);

  const detectSystemTheme = (): Theme =>
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  const applyTheme = (newTheme: Theme) => {
    document.documentElement.setAttribute("data-theme", newTheme);
    updateFavicon(newTheme);
    localStorage.setItem("theme", newTheme);
    setTheme(newTheme);
  };

  // The purple favicon works on light and dark tabs, so it no longer swaps
  // with the theme; this just makes sure the icon link points at it.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const updateFavicon = (_theme: Theme) => {
    const link =
      document.querySelector<HTMLLinkElement>("link[rel='icon']") ||
      document.createElement("link");

    link.rel = "icon";
    link.type = "image/x-icon";
    link.href = "/favicon-2026.ico";

    if (!link.parentElement) document.head.appendChild(link);
  };

  useEffect(() => {
    const stored = localStorage.getItem("theme") as Theme | null;
    const initial = stored || detectSystemTheme();
    const mode = stored === "dark" || stored === "light" ? stored : "system";

    setType(mode);
    applyTheme(initial);
  }, []);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    if (type === "system") {
      const systemTheme = detectSystemTheme();
      applyTheme(systemTheme);
    } else {
      applyTheme(type);
    }
  }, [type]);

  return (
    <ThemeContext.Provider value={{ theme, type, setTheme, setType }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);