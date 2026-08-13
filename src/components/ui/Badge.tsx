import React from "react";
import { BadgeColor } from "../../types";

interface BadgeProps {
  children: React.ReactNode;
  color?: BadgeColor;
}

export default function Badge({ children, color = "amber" }: BadgeProps) {
  const colors: Record<BadgeColor, string> = {
    amber: "bg-[#1c1f26] text-[#f2a93b]",
    cyan: "text-[#5ec8d8]",
  };
  return (
    <span className={`text-[10px] px-2 py-0.5 rounded font-mono ${colors[color]}`}>
      {children}
    </span>
  );
}
