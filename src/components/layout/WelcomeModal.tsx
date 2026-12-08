"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { announcementMessage } from "@/data/site";

const DISMISS_KEY = "elevaro-welcome-dismissed";

function readDismissed() {
  try {
    return window.localStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

function subscribeToDismissal(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

export function WelcomeModal() {
  const dismissed = useSyncExternalStore(subscribeToDismissal, readDismissed, () => true);
  const [closedThisVisit, setClosedThisVisit] = useState(false);
  const isOpen = !dismissed && !closedThisVisit;
  const [headline, tagline] = announcementMessage.split(". ");
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setClosedThisVisit(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Storage can be unavailable in private or restricted contexts.
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-charcoal/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
      aria-describedby="welcome-modal-description"
      onClick={close}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden border border-border bg-white shadow-[0_30px_80px_-20px_rgba(23,23,23,0.35)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="bg-charcoal px-7 py-9 text-white sm:px-10 sm:py-11">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-champagne uppercase">
            ELEVARO
          </p>
          <h2
            id="welcome-modal-title"
            className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            {headline}.
          </h2>
          <p id="welcome-modal-description" className="mt-3 text-sm leading-7 text-white/70">
            {tagline} Explore a considered collection of premium phones, laptops, audio, and everyday
            technology.
          </p>
        </div>

        <div className="flex flex-col gap-3 px-7 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <button
            type="button"
            onClick={close}
            className="inline-flex h-11 items-center justify-center border border-border px-5 text-sm font-medium text-charcoal transition hover:border-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            Continue browsing
          </button>
          <Link
            href="/shop"
            onClick={close}
            className="inline-flex h-11 items-center justify-center gap-2 bg-charcoal px-5 text-sm font-medium text-white transition hover:bg-[#2a2a2a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2"
          >
            Explore the collection
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={close}
          aria-label="Close welcome message"
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
