"use client";

import { createContext, useContext, type ReactNode } from "react";

const PrefixContext = createContext("");

export function PrefixProvider({
  prefix,
  children,
}: {
  prefix: string;
  children: ReactNode;
}) {
  return (
    <PrefixContext.Provider value={prefix}>{children}</PrefixContext.Provider>
  );
}

export function usePrefix(): string {
  return useContext(PrefixContext);
}
