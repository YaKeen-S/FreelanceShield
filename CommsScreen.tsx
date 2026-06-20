import React, { useState, useEffect, useRef } from "react";
import { useAppData } from "../context/AppDataContext";
import { Card } from "../components/Card";
import { ShieldBanner } from "../components/ShieldBanner";
import { Send, Lock, Globe, MessageSquare } from "lucide-react";

interface CommsScreenProps {
  initialActiveConvoId?: string | null;
}

export const CommsScreen: React.FC<CommsScreenProps> = ({ initialActiveConvoId }) => {
  const { conversations, sendMessage, markConversationRead } = useAppData();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [inputText, setInputText] = useState("");
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Pick first conversation dynamically if none selected, or use requested initial id
  useEffect(() => {
    if (initialActiveConvoId) {
      setActiveId(initialActiveConvoId);
      markConversationRead(initialActiveConvoId);
    } else if (!activeId && conversations.length > 0) {
      setActiveId(conversations[0].id);
      markConversationRead(conversations[0].id);
    }
  }, [initialActiveConvoId, conversations, activeId]);

  const activeConvo = conversations.find((c) => c.id === activeId);

  // Auto-scroll chat panel to bottom on new messages
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConvo?.messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeId) return;
    sendMessage(activeId, inputText);
    setInputText("");
  };

  const colorMap = {
    blue: "bg-blue-brand-dim text-blue-brand border-blue-brand/20",
    accent: "bg-accent/10 text-accent border-accent/20",
    amber: "bg-amber-brand-dim text-amber-brand border-amber-brand/20",
    red: "bg-red-brand-dim text-red-brand border-red-brand/20",
  };

  return (
    <div className="space-y-6 font-sans flex flex-col h-[calc(100vh-8rem)]">
      {/* Encryption Header Panel */}
      <div className="shrink-0">
        <ShieldBanner
          icon="chatbubble-ellipses"
          title="Direct Encrypted Communication Bridge"
          description="E2E encrypted secure channel. Overpass PTA restrictions on WhatsApp & Telegram — chat with overseas clients securely."
          statValue="E2E"
          statLabel="Encryption Active"
          variant="accent"
        />
      </div>

      {/* Main split-pane content */}
      <div className="flex-1 flex flex-col md:flex-row gap-5 min-h-0">
        {/* Left side list of clients */}
        <div className="w-full md:w-80 shrink-0 flex flex-col gap-2 min-h-0 overflow-y-auto">
          <h3 className="font-display font-semibold text-xs text-text-secondary uppercase tracking-wider mb-1 px-1">
            Protected Contacts
          </h3>
          
          <div className="flex md:flex-col gap-2.5 overflow-x-auto md:overflow-x-visible pb-2.5 md:pb-0 shrink-0 md:shrink">
            {conversations.map((c) => {
              const borderAccentStyle = c.id === activeId
                ? "border-accent/30 bg-accent/5 md:bg-accent/5"
                : "border-white/5 bg-bg-card hover:border-white/10";
              const col = colorMap[c.color] || colorMap.blue;
              const lastMsg = c.messages[c.messages.length - 1];

              return (
                <div
                  key={c.id}
                  onClick={() => {
                    setActiveId(c.id);
                    markConversationRead(c.id);
                  }}
                  className={`flex items-center gap-3.5 p-3 rounded-2xl border cursor-pointer select-none transition-all duration-300 min-w-[11.5rem] md:min-w-0 ${borderAccentStyle}`}
                >
                  <div className={`w-8 h-8 rounded-full shrink-0 font-display font-black text-xs flex items-center justify-center border ${col}`}>
                    {c.initials}
                  </div>
                  <div className="flex-1 min-w-0 hidden md:block">
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="font-semibold text-sm text-white truncate">{c.name}</span>
                      <Globe size={11} className="text-text-muted shrink-0" />
                    </div>
                    <p className={`text-xs mt-0.5 truncate ${c.unread ? "text-accent font-semibold" : "text-text-secondary"}`}>
                      {lastMsg?.text}
                    </p>
                  </div>
                  {/* Small mobile text */}
                  <span className="text-xs font-semibold text-white truncate md:hidden">{c.name}</span>
                  {c.unread && (
                    <span className="shrink-0 w-2.5 h-2.5 rounded-full bg-accent border border-bg-base" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right side active thread chat box */}
        <div className="flex-1 flex flex-col bg-bg-card border border-white/5 rounded-3xl overflow-hidden min-h-[22rem] md:min-h-0 shadow-lg">
          {activeConvo ? (
            <>
              {/* Chat subheader detail */}
              <div className="bg-bg-surface/50 border-b border-white/5 px-6 py-4 flex items-center justify-between gap-4">
                <div>
                  <h4 className="font-display font-bold text-sm text-white">{activeConvo.name}</h4>
                  <span className="text-[10px] uppercase font-bold text-text-secondary tracking-widest block font-mono mt-0.5">
                    Client Node: {activeConvo.location}
                  </span>
                </div>
                <div className="bg-accent/10 border border-accent/25 text-accent rounded-full text-xs font-mono font-semibold px-3 py-1.5 flex items-center gap-1.5 shadow-sm shadow-accent/5">
                  <Lock size={12} />
                  <span>Secure Session</span>
                </div>
              </div>

              {/* Chat scrolling thread bubble window */}
              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                {activeConvo.messages.map((m) => {
                  const isMe = m.from === "me";
                  return (
                    <div
                      key={m.id}
                      className={`flex flex-col max-w-[85%] ${isMe ? "ml-auto items-end" : "mr-auto items-start"}`}
                    >
                      <span className="text-[10px] text-text-muted font-mono mb-1">{m.time}</span>
                      <div
                        className={`px-4.5 py-3 rounded-2xl leading-relaxed text-sm font-sans ${
                          isMe
                            ? "bg-accent text-bg-base font-semibold rounded-tr-none shadow-md shadow-accent/5"
                            : "bg-bg-hover text-white rounded-tl-none border border-white/5"
                        }`}
                      >
                        {m.text}
                      </div>
                    </div>
                  );
                })}
                <div ref={chatBottomRef} />
              </div>

              {/* Secure message entry field bar */}
              <form onSubmit={handleSend} className="p-4 border-t border-white/5 bg-bg-surface/30 flex gap-3.5">
                <input
                  type="text"
                  placeholder="Type an encrypted message..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="flex-grow bg-bg-base border border-white/10 focus:border-accent/40 rounded-xl px-4 py-3 text-xs md:text-sm text-white placeholder-text-muted outline-none outline-0 transition-all"
                />
                <button
                  type="submit"
                  className="w-11 h-11 shrink-0 bg-accent hover:bg-accent/90 text-bg-base flex items-center justify-center rounded-xl shadow-md shadow-accent/20 cursor-pointer"
                >
                  <Send size={16} />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 font-display">
              <MessageSquare size={36} className="text-text-muted mb-3" />
              <p className="text-text-secondary text-sm">Select a contact to begin secure messaging.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default CommsScreen;
