import React, { useState } from "react";
import { useAppData } from "../context/AppDataContext";
import { Card } from "../components/Card";
import { Pill } from "../components/Pill";
import { ShieldBanner } from "../components/ShieldBanner";
import { ChevronDown, ChevronUp, FileText, Scale, Settings } from "lucide-react";

export const BanAlertScreen: React.FC = () => {
  const { banAlerts, activeBlocksCount } = useAppData();
  const [openGuideIndex, setOpenGuideIndex] = useState<number | null>(null);

  const statusVariantMap = {
    accessible: "green" as const,
    intermittent: "amber" as const,
    blocked: "red" as const,
  };

  const guides = [
    {
      title: "How to request a PTA unblock",
      desc: "Step-by-step process to file a formal unblocking request with PTA for your business.",
      details: "Freelancers and companies registered with Pakistan Software Export Board (PSEB) can file a formal unblocking petition. You need to download Annexure-A from PSEB/PTA, fill it with your business description, PSEB registration number, IP addresses, and submit it directly to IPregistration@pta.gov.pk for fast-track processing.",
      icon: <FileText size={16} className="text-accent" />,
    },
    {
      title: "Register VPN / IP for your business",
      desc: "PTA whitelist form — freelancers and companies can register IPs to avoid disruption.",
      details: "To register, log in to the PTA Smart System (smart.pta.gov.pk). Navigate to the IP/VPN Registration tab. Provide your ISP name, static public IP, PSEB registration cert, or a letter from your foreign employer. Freelance whitelisting usually takes 48-72 hours to approve, assigning you a designated routing tunnel.",
      icon: <Settings size={16} className="text-accent" />,
    },
    {
      title: "Your digital rights (PECA 2016)",
      desc: "Know your rights under Pakistani cyber law. What PTA can and cannot do.",
      details: "Under the Prevention of Electronic Crimes Act (PECA) 2016, you have rights regarding privacy and digital trade. Blocking orders must follow strict guidelines under Section 37. Any arbitrary block impacting livelihood (such as freelance portals) can be legally contested through trade association appeals.",
      icon: <Scale size={16} className="text-accent" />,
    },
  ];

  return (
    <div className="space-y-6 font-sans">
      {/* Dynamic PTA Alerts count banner flag */}
      <ShieldBanner
        icon="warning"
        variant="amber"
        title={`${activeBlocksCount} platforms currently blocked`}
        description="PTA (Parent Authority) has active blocking orders on these domains. Secure proxy routing is unaffected."
        statValue="Alert"
        statLabel="Live Feed"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left pane: PTA Block Details table */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="font-display font-semibold text-base text-white font-sans">PTA Domain Alerts</h3>
          <Card className="divide-y divide-white/5 space-y-3">
            {banAlerts.map((b, idx) => (
              <div
                key={b.id}
                className={`flex items-center justify-between text-sm py-1.5 ${
                  idx === 0 ? "" : "pt-3"
                }`}
              >
                <div className="flex items-center gap-2.5 font-sans font-semibold text-white">
                  <div className={`w-1.5 h-1.5 rounded-full ${b.status === "blocked" ? "bg-red-brand shrink-0" : "bg-accent shrink-0 animate-ping"}`} />
                  <span>{b.name}</span>
                </div>
                <Pill label={b.note} variant={statusVariantMap[b.status]} />
              </div>
            ))}
          </Card>
        </div>

        {/* Right pane: Interactive help guides details accordions */}
        <div className="lg:col-span-7 space-y-3">
          <h3 className="font-display font-semibold text-base text-white font-sans">Digital Law & Unblock Guides</h3>
          
          <div className="space-y-3">
            {guides.map((g, idx) => {
              const isOpen = openGuideIndex === idx;
              return (
                <Card
                  key={g.title}
                  onClick={() => setOpenGuideIndex(isOpen ? null : idx)}
                  className="duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                      {g.icon}
                    </div>
                    <div className="flex-1 min-w-0 pr-2">
                      <h4 className="font-sans font-bold text-sm text-white group-hover:text-accent duration-200">
                        {g.title}
                      </h4>
                      <p className="text-xs text-text-secondary mt-1">{g.desc}</p>
                    </div>
                    <div className="text-text-secondary self-center shrink-0">
                      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>

                  {isOpen && (
                    <div className="mt-4 pt-4 border-t border-white/5 text-xs md:text-sm text-text-secondary leading-relaxed bg-bg-surface/30 p-4 rounded-xl">
                      {g.details}
                      <a
                        href="https://www.pta.gov.pk/"
                        target="_blank"
                        rel="referrer"
                        className="text-accent hover:underline font-semibold block mt-3 font-sans"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Visit official PTA web portal →
                      </a>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
export default BanAlertScreen;
