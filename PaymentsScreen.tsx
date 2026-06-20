import React, { useState } from "react";
import { useAppData } from "../context/AppDataContext";
import { Card } from "../components/Card";
import { Pill } from "../components/Pill";
import { ArrowDownLeft, ArrowUpRight, DollarSign, Wallet, CheckCircle, Globe, Smartphone, Landmark, HelpCircle } from "lucide-react";

export const PaymentsScreen: React.FC = () => {
  const { balance, transactions, payoutMethods, withdraw } = useAppData();
  const [modalOpen, setModalVisible] = useState(false);
  const [selectedMethodId, setSelectedMethodId] = useState<string | null>(null);
  const [withdrawSuccess, setWithdrawSuccess] = useState(false);

  const pendingAmount = 998;
  const yearlyTotal = "11.2k";
  const feeRate = "1.5%";

  const connectedMethods = payoutMethods.filter((m) => m.connected);

  const handleWithdrawClick = () => {
    const connected = payoutMethods.find((m) => m.connected);
    if (connected) {
      setSelectedMethodId(connected.id);
    }
    setModalVisible(true);
    setWithdrawSuccess(false);
  };

  const handleConfirmWithdraw = () => {
    const method = payoutMethods.find((m) => m.id === selectedMethodId);
    if (!method) return;

    if (balance <= 0) {
      alert("You don't have any funds available to withdraw right now.");
      setModalVisible(false);
      return;
    }

    withdraw(balance, method.name);
    setWithdrawSuccess(true);
    setTimeout(() => {
      setModalVisible(false);
      setWithdrawSuccess(false);
    }, 1800);
  };

  // Get payout method logo
  const renderPayoutIcon = (name: string) => {
    const size = 16;
    if (name.includes("Crypto") || name.includes("USDT")) {
      return <Landmark size={size} className="text-accent" />;
    } else if (name === "Wise (USD)") {
      return <Globe size={size} className="text-blue-brand" />;
    } else {
      return <Smartphone size={size} className="text-accent" />;
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* 4 Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-bg-card to-accent/5">
          <span className="text-[10px] uppercase font-bold text-text-secondary tracking-widest block font-mono">
            Available Balance
          </span>
          <div className="text-2xl md:text-3xl font-display font-black text-white mt-1.5 leading-none">
            ${balance}
          </div>
          <div className="text-xs font-semibold text-accent mt-3">Ready to withdraw</div>
        </Card>

        <Card>
          <span className="text-[10px] uppercase font-bold text-text-secondary tracking-widest block font-mono">
            Pending Funds
          </span>
          <div className="text-2xl md:text-3xl font-display font-black text-white mt-1.5 leading-none">
            ${pendingAmount}
          </div>
          <div className="text-xs font-semibold text-amber-brand mt-3 font-mono">2 Invoices outstanding</div>
        </Card>

        <Card>
          <span className="text-[10px] uppercase font-bold text-text-secondary tracking-widest block font-mono">
            This Year Total
          </span>
          <div className="text-2xl md:text-3xl font-display font-black text-white mt-1.5 leading-none">
            ${yearlyTotal}
          </div>
          <div className="text-xs font-semibold text-accent mt-3">+34% vs last year</div>
        </Card>

        <Card>
          <span className="text-[10px] uppercase font-bold text-text-secondary tracking-widest block font-mono">
            Platform Gateway Fee
          </span>
          <div className="text-2xl md:text-3xl font-display font-black text-white mt-1.5 leading-none">
            {feeRate}
          </div>
          <div className="text-xs font-semibold text-accent/80 mt-3">Flat rate pricing</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Connected Payout Methods & Actions */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="font-display font-semibold text-base text-white">Payout Methods</h3>
          
          <Card className="space-y-4">
            <div className="space-y-3.5">
              {payoutMethods.map((m, idx) => (
                <div
                  key={m.id}
                  className={`flex items-start justify-between gap-3 text-sm ${
                    idx < payoutMethods.length - 1 ? "border-b border-white/5 pb-3.5" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-bg-surface border border-white/5 flex items-center justify-center text-text-secondary shrink-0">
                      {renderPayoutIcon(m.name)}
                    </div>
                    <div>
                      <h4 className="font-sans font-semibold text-white leading-tight">{m.name}</h4>
                      <p className="text-xs text-text-secondary mt-1">{m.desc}</p>
                    </div>
                  </div>
                  <Pill
                    label={m.connected ? "Connected" : "Setup needed"}
                    variant={m.connected ? "green" : "amber"}
                  />
                </div>
              ))}
            </div>

            {/* Withdraw button */}
            <button
              onClick={handleWithdrawClick}
              disabled={balance <= 0}
              className="w-full bg-accent disabled:opacity-40 disabled:cursor-not-allowed hover:bg-accent/90 text-bg-base font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-accent/20 transition-all text-xs md:text-sm font-sans flex items-center justify-center gap-2 cursor-pointer mt-3"
            >
              <Wallet size={16} />
              <span>Withdraw Available Balance (${balance})</span>
            </button>
          </Card>
        </div>

        {/* Right Side: Transaction Logs list */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-display font-semibold text-base text-white">Recent Transactions</h3>

          <Card className="divide-y divide-white/5 space-y-3.5">
            {transactions.map((t, idx) => {
              const isCredit = t.type === "credit";
              return (
                <div
                  key={t.id}
                  className={`flex items-center justify-between text-sm py-1 ${
                    idx === 0 ? "" : "pt-3.5"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    {/* Badge Credit vs Debit icon */}
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                        isCredit
                          ? "bg-accent/10 border-accent/20 text-accent"
                          : "bg-red-brand/10 border-red-brand/20 text-red-brand"
                      }`}
                    >
                      {isCredit ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                    </div>
                    <div>
                      <h4 className="font-sans font-semibold text-white leading-tight">{t.name}</h4>
                      <p className="text-xs text-text-secondary mt-1">
                        {t.time} {t.method && `· ${t.method}`}
                      </p>
                    </div>
                  </div>
                  <span className={`font-sans font-extrabold text-sm ${isCredit ? "text-accent" : "text-text-secondary"}`}>
                    {isCredit ? "+" : "-"}${t.amount}
                  </span>
                </div>
              );
            })}
          </Card>
        </div>
      </div>

      {/* Withdrawal Popup Dialog Modal simulation */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 transition-all duration-300 font-sans">
          <div className="bg-bg-card border border-white/5 rounded-3xl p-6 w-full max-w-md shadow-2xl relative space-y-5 animate-in fade-in zoom-in-95 duration-200">
            {withdrawSuccess ? (
              <div className="text-center py-6 space-y-3.5">
                <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center text-accent mx-auto animate-bounce">
                  <CheckCircle size={28} />
                </div>
                <h4 className="text-base font-display font-bold text-white">Withdrawal Dispatched!</h4>
                <p className="text-xs text-text-secondary leading-relaxed px-4">
                  Awesome! Your available balance is on its way to your destination account routing.
                </p>
              </div>
            ) : (
              <>
                <div>
                  <h3 className="text-lg font-display font-bold text-white">Dispatch Funds</h3>
                  <p className="text-xs text-text-secondary mt-1">
                    Select your connected payout method to route your available ${balance} balance securely.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {connectedMethods.map((m) => (
                    <div
                      key={m.id}
                      onClick={() => setSelectedMethodId(m.id)}
                      className={`flex items-center justify-between p-3.5 border rounded-2xl cursor-pointer duration-200 transition-all ${
                        selectedMethodId === m.id
                          ? "bg-accent/10 border-accent text-accent"
                          : "bg-bg-surface hover:bg-white/5 border-white/5 text-white"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {renderPayoutIcon(m.name)}
                        <span className="font-semibold text-xs md:text-sm">{m.name}</span>
                      </div>
                      {selectedMethodId === m.id && (
                        <CheckCircle size={16} className="text-accent" />
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setModalVisible(false)}
                    className="flex-1 bg-bg-surface hover:bg-white/5 border border-white/5 text-white font-semibold py-3 rounded-xl text-xs md:text-sm duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmWithdraw}
                    className="flex-1 bg-accent hover:bg-accent/90 text-bg-base font-bold py-3 rounded-xl text-xs md:text-sm duration-200 shadow-md shadow-accent/10"
                  >
                    Confirm
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
export default PaymentsScreen;
