"use client";

import { useEffect, useRef } from "react";

const focusableSelector =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

export function useModalAccessibility({ enabled, onClose }) {
  const rootRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!enabled || !rootRef.current) {
      return;
    }

    const root = rootRef.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const getFocusableElements = () =>
      [...root.querySelectorAll(focusableSelector)].filter(
        (element) => element.getClientRects().length > 0,
      );

    document.body.style.overflow = "hidden";
    const initialFocus =
      root.querySelector("[data-modal-initial-focus]") ||
      getFocusableElements()[0] ||
      root;
    initialFocus.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusableElements = getFocusableElements();
      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];

      if (!first) {
        event.preventDefault();
        root.focus();
      } else if (
        event.shiftKey &&
        (document.activeElement === first || !root.contains(document.activeElement))
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last || !root.contains(document.activeElement))
      ) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus();
      }
    };
  }, [enabled]);

  return rootRef;
}
