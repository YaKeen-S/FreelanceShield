import React from "react";
import { ShieldCheck, Wifi, AlertTriangle, MessageSquare, Terminal } from "lucide-react";

interface ShieldBannerProps {
  icon?: "shield-checkmark" | "warning" | "wifi" | "chatbubble-ellipses" | "terminal";
  title: string;
  description: string;
  statValue?: string;
  statLabel?: string;
  variant?: "accent" | "amber";
}

export const ShieldBanner: React.FC<ShieldBannerProps> = ({
  icon = "shield-checkmark",
  title,
  description,
  statValue,
  statLabel,
  variant = "accent",
}) => {
  const isAmber = variant === "amber";

  // Icon mapping
  const renderIcon = () => {
    const size = 20;
    const colorClass = isAmber ? "text-amber-brand" : "text-accent";
    switch (icon) {
      case "warning":
        return <AlertTriangle size={size} className={colorClass} />;
      case "wifi":
        return <Wifi size={size} className={colorClass} />;
      case "chatbubble-ellipses":
        return <MessageSquare size={size} className={colorClass} />;
      case "terminal":
        return <Terminal size={size} className={colorClass} />;
      case "shield-checkmark":
      default:
        return <ShieldCheck size={size} className={colorClass} />;
    }
  };

  return (
    <div
      className={`flex flex-col md:flex-row items-start md:items-center gap-4 bg-bg-card/75 border p-4 md:p-5 rounded-2xl transition-all duration-300 ${
        isAmber ? "border-amber-brand/20 bg-gradient-to-r from-bg-card to-amber-brand/5" : "border-accent/15 bg-gradient-to-r from-bg-card to-accent/5"
      }`}
    >
      <div
        className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center border transition-all duration-300 ${
          isAmber ? "bg-amber-brand/10 border-amber-brand/20 shadow-lg shadow-amber-brand/5" : "bg-accent/10 border-accent/20 shadow-lg shadow-accent/5"
        }`}
      >
        {renderIcon()}
      </div>

      <div className="flex-1 min-w-0">
        <h4 className={`font-display font-semibold text-sm ${isAmber ? "text-amber-brand" : "text-accent"}`}>
          {title}
        </h4>
        <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">
          {description}
        </p>
      </div>

      {statValue && (
        <div className="shrink-0 flex md:flex-col items-baseline md:items-end gap-2 md:gap-0 mt-3 md:mt-0 font-mono">
          <span className={`text-xl font-bold font-display ${isAmber ? "text-amber-brand" : "text-accent"}`}>
            {statValue}
          </span>
          {statLabel && <span className="text-[10px] uppercase font-bold text-text-secondary tracking-widest">{statLabel}</span>}
        </div>
      )}
    </div>
  );
};
export default ShieldBanner;
