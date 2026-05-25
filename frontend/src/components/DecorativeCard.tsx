// src/components/DecorativeCard.tsx
import { ReactNode } from "react";

interface DecorativeCardProps {
  children: ReactNode;
  topSymbol?: ReactNode;
  className?: string;
}

export default function DecorativeCard({
  children,
  topSymbol,
  className = "",
}: DecorativeCardProps) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-xl overflow-hidden border border-gold/20 relative ${className}`}
    >
      <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-gold/30 rounded-tr-2xl"></div>
      <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-gold/30 rounded-bl-2xl"></div>
      {topSymbol && (
        <div className="flex justify-center pt-10 pb-4">{topSymbol}</div>
      )}
      <div className="p-8 pt-0 md:p-8">{children}</div>
    </div>
  );
}
