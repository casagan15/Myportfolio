import React from "react";
import { ButtonVariant } from "../../types";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: ButtonVariant;
}

export default function Button({ children, href = "#", variant = "primary" }: ButtonProps) {
  const base = "px-5 py-2.5 rounded-md font-medium text-sm transition";
  const variants: Record<ButtonVariant, string> = {
    primary: "bg-[#f2a93b] text-[#0d0f13] hover:bg-[#e0982a]",
    outline: "border border-[#2a2e37] hover:border-[#5ec8d8]",
  };
  return (
    <a href={href} className={`${base} ${variants[variant]}`}>
      {children}
    </a>
  );
}
