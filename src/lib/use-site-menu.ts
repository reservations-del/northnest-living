import { useEffect, useRef, useState } from "react";

export function useSiteMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const drawer = document.getElementById("navDrawer");
    const focusableItems = () =>
      drawer
        ? Array.from(drawer.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"))
        : [];

    focusableItems()[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;
      const items = focusableItems();
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return {
    isOpen,
    triggerRef,
    toggle: () => setIsOpen((open) => !open),
    close: () => {
      setIsOpen(false);
      triggerRef.current?.focus();
    },
  };
}
