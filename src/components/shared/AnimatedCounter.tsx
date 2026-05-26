"use client";

import { useInView, animate } from "framer-motion";
import { useEffect, useRef } from "react";

interface Props {
  value: string;
  label: string;
}

export default function AnimatedCounter({ value, label }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  const isNumeric = /^\d+/.test(value);
  const numericPart = parseInt(value.replace(/\D/g, ""), 10);
  const suffix = value.replace(/^\d+/, "");

  useEffect(() => {
    if (!inView || !isNumeric || !ref.current) return;

    const controls = animate(0, numericPart, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate(v) {
        if (ref.current) {
          ref.current.textContent = Math.round(v) + suffix;
        }
      },
    });

    return () => controls.stop();
  }, [inView, numericPart, suffix, isNumeric]);

  return (
    <span ref={ref} className="tabular-nums">
      {isNumeric ? "0" + suffix : value}
    </span>
  );
}
