import React from "react";

interface CardProps {
  children: React.ReactNode;
}

export default function Card({ children }: CardProps) {
  return (
    <div className="bg-[#14161a] border border-[#1e2128] rounded-lg p-5 hover:border-[#5ec8d8] transition group">
      {children}
    </div>
  );
}
