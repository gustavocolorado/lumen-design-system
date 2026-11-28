import type { HTMLAttributes, ReactNode } from "react";

type ThemeScopeProps = HTMLAttributes<HTMLDivElement> & {
  theme: "light" | "dark";
  children: ReactNode;
};

/**
 * Atom, new in Prism. Flips the tokens for everything inside it, independent of the page's mode:
 * a dark Clara Intelligence panel on a light page, or a light card on the dark stage. Tokens are
 * re-declared on [data-theme] (see build-tokens), so components inside need nothing special.
 */
export function ThemeScope({ theme, children, ...rest }: ThemeScopeProps) {
  return (
    <div data-theme={theme} {...rest}>
      {children}
    </div>
  );
}
