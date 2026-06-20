import React from "react";

interface PillProps {
  label: string;
  variant: "green" | "amber" | "red";
}

export const Pill: React.FC<PillProps> = ({ label, variant }) => {
  const styles = {
    green: "bg-accent/10 text-accent border border-accent/20",
    amber: "bg-amber-brand/10 text-amber-brand border border-amber-brand/20",
    red: "bg-red-brand/10 text-red-brand border border-red-brand/20",
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-mono font-medium ${styles[variant]}`}>
      {label}
    </span>
  );
};
