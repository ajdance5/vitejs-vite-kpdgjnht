export type Screen = 'dashboard' | 'results' | 'metric';

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  quickReplies?: string[];
  components?: ('bp_row' | 'feedback')[];
  hideTimestamp?: boolean;
}
