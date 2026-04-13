"use client";

import { createContext, useContext, useMemo, useRef, useState } from "react";

type CursorPointer = {
  x: number;
  y: number;
  visible: boolean;
};

type CursorStore = {
  pointerRef: React.MutableRefObject<CursorPointer>;
  interactiveRef: React.MutableRefObject<boolean>;
  variantRef: React.MutableRefObject<"default" | "interactive" | "hero" | "card">;
  loading: boolean;
  setLoading: (value: boolean) => void;
  setPointer: (x: number, y: number) => void;
  setVisible: (value: boolean) => void;
  setInteractive: (value: boolean) => void;
  setVariant: (value: "default" | "interactive" | "hero" | "card") => void;
};

const CursorStoreContext = createContext<CursorStore | null>(null);

export function CursorStoreProvider({ children }: { children: React.ReactNode }) {
  const pointerRef = useRef<CursorPointer>({ x: 0, y: 0, visible: false });
  const interactiveRef = useRef(false);
  const variantRef = useRef<"default" | "interactive" | "hero" | "card">("default");
  const [loading, setLoading] = useState(false);

  const value = useMemo<CursorStore>(
    () => ({
      pointerRef,
      interactiveRef,
      variantRef,
      loading,
      setLoading,
      setPointer: (x, y) => {
        pointerRef.current.x = x;
        pointerRef.current.y = y;
      },
      setVisible: (visible) => {
        pointerRef.current.visible = visible;
      },
      setInteractive: (value) => {
        interactiveRef.current = value;
      },
      setVariant: (value) => {
        variantRef.current = value;
      },
    }),
    [loading],
  );

  return <CursorStoreContext.Provider value={value}>{children}</CursorStoreContext.Provider>;
}

export function useCursorStore() {
  const context = useContext(CursorStoreContext);

  if (!context) {
    throw new Error("useCursorStore must be used within CursorStoreProvider");
  }

  return context;
}
