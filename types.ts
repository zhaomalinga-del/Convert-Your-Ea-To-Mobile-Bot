export enum ViewState {
  LANDING = 'LANDING',
  DASHBOARD = 'DASHBOARD'
}

export interface BotStatus {
  id: string;
  name: string;
  status: 'RUNNING' | 'STOPPED' | 'ANALYZING';
  profit: number;
  winRate: number;
  strategyType: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface StrategyAnalysis {
  summary: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  recommendations: string[];
}
