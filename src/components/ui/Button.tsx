import React from "react";
import { Link } from "react-router-dom";
import { ButtonVariant } from "../../types";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: ButtonVariant;
}

export default function Button({ children, href = "#", variant = "primary" }: ButtonProps) {
  const base = "inline-flex items-center justify-center px-4 sm:px-5 py-2 sm:py-2.5 rounded-md font-medium text-xs sm:text-sm transition whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ec8d8] focus-visible:ring-offset-2 active:scale-95";
  const variants: Record<ButtonVariant, string> = {
    primary: "bg-[#0d0f13] text-white shadow-sm hover:bg-[#2a2e37] hover:shadow-md",
    outline: "border border-[#2a2e37] text-[#0d0f13] hover:bg-[#0d0f13] hover:text-white",
  };
  return (
    <Link to={href} className={`${base} ${variants[variant]}`}>
      {children}
    </Link>
  );
}
