// src/components/providers.tsx
"use client";

import { ThemeProvider } from "@/components/theme-provider"; // ← NUEVO
import { AppProvider } from "@/context/app-context";
import { DataProvider } from "@/context/data-context";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <AppProvider>
        <DataProvider>
          {children}
        </DataProvider>
      </AppProvider>
    </ThemeProvider>
  );
}