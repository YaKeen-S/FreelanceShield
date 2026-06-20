import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ children, className = "", onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-bg-card border border-white/5 p-5 md:p-6 rounded-2xl shadow-xl shadow-black/40 transition-all duration-300 ${
        onClick ? "cursor-pointer hover:border-accent/40 bg-radial hover:shadow-accent/5" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
};
export default Card;
