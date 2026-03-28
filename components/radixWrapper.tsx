"use client";

import { Theme } from "@radix-ui/themes";
import { useTheme } from "next-themes";

export function ThemeWrapper({ children }) {
  const { resolvedTheme } = useTheme();

  return (
    <Theme appearance={resolvedTheme}>
      {children}
    </Theme>
  );
}

