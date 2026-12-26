"use client";

import React from "react";
import { PYLARIX_SVG_PATHS, PYLARIX_VIEWBOX } from "@/lib/pylarix-geometry";

interface PylarixMarkProps {
  className?: string;
  variant?: "navy" | "crisp" | "cobalt";
}

export function PylarixMark({
  className = "h-7 w-7",
  variant = "navy",
}: PylarixMarkProps) {
  const primaryFill =
    variant === "crisp"
      ? "#FFFFFF"
      : variant === "cobalt"
        ? "#315BCE"
        : "#17264F";

  return (
    <svg
      viewBox={PYLARIX_VIEWBOX}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d={PYLARIX_SVG_PATHS.crown} fill={primaryFill} />
      <path d={PYLARIX_SVG_PATHS.leftWing} fill={primaryFill} />
      <path d={PYLARIX_SVG_PATHS.rightWing} fill="#315BCE" />
    </svg>
  );
}
