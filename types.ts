export interface Message {
  id: string;
  from: 'me' | 'them';
  text: string;
  time: string;
}

export interface Conversation {
  id: string;
  name: string;
  location: string;
  initials: string;
  color: 'blue' | 'accent' | 'amber' | 'red';
  unread: boolean;
  lastTime: string;
  messages: Message[];
}

export interface Project {
  id: string;
  name: string;
  client: string;
  due: string;
  progress: number;
  amount: number;
  color: 'blue' | 'accent' | 'amber' | 'red';
}

export interface Transaction {
  id: string;
  name: string;
  method: string;
  time: string;
  amount: number;
  type: 'credit' | 'debit';
}

export interface PlatformStatus {
  id: string;
  name: string;
  status: 'accessible' | 'intermittent' | 'blocked';
}

export interface BanAlert {
  id: string;
  name: string;
  status: 'accessible' | 'intermittent' | 'blocked';
  note: string;
}

export interface PayoutMethod {
  id: string;
  name: string;
  desc: string;
  connected: boolean;
}

export interface User {
  name: string;
  email: string;
  role: string;
  plan: string;
  createdAt: string;
}
