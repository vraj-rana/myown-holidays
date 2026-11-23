import React from "react";

interface VisaOnArrivalStampProps {
  className?: string;
}

export const VisaOnArrivalStamp: React.FC<VisaOnArrivalStampProps> = ({ className = "" }) => {
  return (
    <div
      className={`relative inline-block select-none pointer-events-none drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-105 ${className}`}
      title="Visa on Arrival for Indian Passport Holders"
    >
      <img
        src="/visa-on-arrival-badge.webp"
        alt="Visa on Arrival Badge"
        width={200}
        height={200}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-contain"
        draggable={false}
      />
    </div>
  );
};
