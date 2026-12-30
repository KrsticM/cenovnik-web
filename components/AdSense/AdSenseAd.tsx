"use client";

import { useEffect, useRef, useState } from "react";
import { AdSlot } from "@/components/ui/ad-slot";
import { AD_TEST, AD_TIMEOUT_MS, ADSENSE_CLIENT, type AdSize } from "@/lib/ads";

interface AdSenseAdProps {
  slot: string;
  size: AdSize;
  className?: string;
}

export function AdSenseAd({ slot, size, className }: AdSenseAdProps) {
  // A loaded ad keeps its size; resizing the window must not request a new one.
  const [{ width, height }] = useState(size);
  const pushed = useRef(false);
  const ins = useRef<HTMLModElement>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const element = ins.current;
      if (element && !element.dataset.adStatus && !element.querySelector("iframe")) setMissing(true);
    }, AD_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // React's dev double effect runs before the script marks the slot, so remember the push ourselves.
    if (pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.error("[AdSenseAd] push failed", err);
    }
  }, []);

  return (
    <AdSlot width={width} height={height} missing={missing} className={className}>
      <ins
        ref={ins}
        className="adsbygoogle"
        style={{ display: "inline-block", width, height }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-adtest={AD_TEST ? "on" : undefined}
      />
    </AdSlot>
  );
}
