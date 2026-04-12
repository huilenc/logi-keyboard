"use client";

import { createContext, useContext, useMemo } from "react";

/** When polar angle (from +Y) exceeds this, key labels/icons tint to match the cap. */
export const LABEL_MATCH_POLAR_RAD = 1.22;

type KeyboardViewValue = {
  labelsMatchCap: boolean;
};

const KeyboardViewContext = createContext<KeyboardViewValue>({
  labelsMatchCap: false,
});

export function useKeyboardView() {
  return useContext(KeyboardViewContext);
}

export function KeyboardViewProvider({
  labelsMatchCap,
  children,
}: {
  labelsMatchCap: boolean;
  children: React.ReactNode;
}) {
  const value = useMemo(() => ({ labelsMatchCap }), [labelsMatchCap]);
  return (
    <KeyboardViewContext.Provider value={value}>
      {children}
    </KeyboardViewContext.Provider>
  );
}
