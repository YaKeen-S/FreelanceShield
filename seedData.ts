import { Project, Conversation, Transaction, PlatformStatus, BanAlert, PayoutMethod } from '../types';

export const seedProjects: Project[] = [
  {
    id: "p1",
    name: "React dashboard — Riaz Corp UK",
    client: "via Upwork",
    due: "Nov 18",
    progress: 0.7,
    amount: 650,
    color: "blue",
  },
  {
    id: "p2",
    name: "SEO content — UK agency",
    client: "via Fiverr",
    due: "Nov 22",
    progress: 0.4,
    amount: 300,
    color: "accent",
  },
  {
    id: "p3",
    name: "Logo design — Toronto client",
    client: "Direct contract",
    due: "Nov 15",
    progress: 0.9,
    amount: 220,
    color: "amber",
  },
  {
    id: "p4",
    name: "WordPress site — Australia",
    client: "via Freelancer",
    due: "Dec 1",
    progress: 0.15,
    amount: 480,
    color: "red",
  },
];

export const seedConversations: Conversation[] = [
  {
    id: "c1",
    name: "James Mitchell",
    location: "UK",
    initials: "JM",
    color: "blue",
    unread: true,
    lastTime: "9:14 am",
    messages: [
      { id: "m1", from: "them", text: "Hey Ali, great progress on the dashboard! Quick question — can you deliver the final build by this Friday?", time: "9:08 am" },
      { id: "m2", from: "me", text: "Yes, Friday works! I have 2 more components to finish. Will share a preview link by Thursday.", time: "9:11 am" },
      { id: "m3", from: "them", text: "Perfect! The client is really happy with the design direction. Can you also add a dark mode toggle?", time: "9:14 am" },
    ],
  },
  {
    id: "c2",
    name: "Sarah Roberts",
    location: "Canada",
    initials: "SR",
    color: "accent",
    unread: true,
    lastTime: "Yesterday",
    messages: [
      { id: "m1", from: "them", text: "Invoice received, payment processing via Wise. Should clear by tomorrow.", time: "Yesterday" },
    ],
  },
  {
    id: "c3",
    name: "Mike K.",
    location: "Australia",
    initials: "MK",
    color: "amber",
    unread: false,
    lastTime: "2 days ago",
    messages: [
      { id: "m1", from: "them", text: "Logo looks great! Can we do a small revision on the color palette? I'll send reference images.", time: "2 days ago" },
    ],
  },
];

export const seedTransactions: Transaction[] = [
  { id: "t1", name: "Riaz Corp payment", method: "via Wise", time: "2 days ago", amount: 650, type: "credit" },
  { id: "t2", name: "Sarah R. milestone", method: "via JazzCash", time: "5 days ago", amount: 300, type: "credit" },
  { id: "t3", name: "Mike K. deposit", method: "Direct", time: "1 week ago", amount: 110, type: "credit" },
  { id: "t4", name: "Platform fee", method: "Monthly", time: "7 days ago", amount: 14, type: "debit" },
  { id: "t5", name: "Withdrawal to JazzCash", method: "", time: "10 days ago", amount: 500, type: "debit" },
];

export const seedPlatformStatus: PlatformStatus[] = [
  { id: "s1", name: "Upwork", status: "accessible" },
  { id: "s2", name: "Fiverr", status: "accessible" },
  { id: "s3", name: "Toptal", status: "accessible" },
  { id: "s4", name: "Freelancer.com", status: "accessible" },
  { id: "s5", name: "LinkedIn", status: "intermittent" },
  { id: "s6", name: "GitHub", status: "accessible" },
  { id: "s7", name: "Slack", status: "accessible" },
];

export const seedBanAlerts: BanAlert[] = [
  { id: "b1", name: "Instagram", status: "blocked", note: "Blocked — PTA" },
  { id: "b2", name: "WhatsApp", status: "blocked", note: "Blocked — PTA" },
  { id: "b3", name: "Telegram", status: "blocked", note: "Blocked — PTA" },
  { id: "b4", name: "Facebook", status: "blocked", note: "Blocked — PTA" },
  { id: "b5", name: "X (Twitter)", status: "accessible", note: "Restored May 2025" },
  { id: "b6", name: "YouTube", status: "accessible", note: "Accessible" },
  { id: "b7", name: "Bluesky", status: "blocked", note: "Blocked — PTA" },
  { id: "b8", name: "TikTok", status: "intermittent", note: "Intermittent" },
];

export const seedPayoutMethods: PayoutMethod[] = [
  { id: "pm1", name: "JazzCash", desc: "PK · 0300-XXXXXXX", connected: true },
  { id: "pm2", name: "Easypaisa", desc: "PK · 0311-XXXXXXX", connected: true },
  { id: "pm3", name: "Wise (USD)", desc: "International · USD account", connected: true },
  { id: "pm4", name: "USDT / Crypto", desc: "TRC-20 · Setup needed", connected: false },
];
