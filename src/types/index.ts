export type MeetingType = "QBR" | "check-in" | "internal";
export type EmailStatus = "needs_reply" | "sent";
export type Sentiment =
  | "positive"
  | "neutral"
  | "negative"
  | "expansion_opportunity";
export type GongCallType = "at_risk" | "expansion" | "general";
export type TaskColumn = "todo" | "in_progress" | "done";
export type ReferralPotential = "high" | "medium" | "low";

export interface Contact {
  id: string;
  name: string;
  persona: string;
  role: string;
  email: string;
}

export interface WhitespaceOpportunity {
  id: string;
  team: string;
  productArea: string;
  estimatedValue: string;
  notes: string;
}

export interface Champion {
  name: string;
  title: string;
  notes: string;
  referralPotential: ReferralPotential;
}

export interface EmailThread {
  id: string;
  subject: string;
  date: string;
  preview: string;
  direction: "inbound" | "outbound";
}

export interface Account {
  id: string;
  name: string;
  healthScore: number;
  engagementScore: number;
  /** % of licensed seats active / feature adoption depth (0–100, higher is better) */
  adoptionScore: number;
  adoptionDetail: string;
  /** Ticket volume and sentiment composite (0–100, higher is better) */
  supportHealthScore: number;
  supportDetail: string;
  /** Combined time-to-renewal and trend (0–100, higher = more at risk) */
  renewalRiskScore: number;
  renewalDetail: string;
  useCase: string;
  product: string;
  contacts: Contact[];
  risks: string[];
  whitespace: WhitespaceOpportunity[];
  champion: Champion;
  emailThreads: EmailThread[];
  notes?: string;
}

export interface Meeting {
  id: string;
  title: string;
  time: string;
  attendees: string[];
  accountId?: string;
  type: MeetingType;
}

export interface InboxEmail {
  id: string;
  from: string;
  subject: string;
  preview: string;
  body: string;
  accountId: string;
  priority: number;
  aiDraft: string;
  status: EmailStatus;
}

export interface GongCall {
  id: string;
  accountId: string;
  title: string;
  date: string;
  callType: GongCallType;
  sentiment: Sentiment;
  riskSignals: string[];
  expansionSignals: string[];
  suggestedActionPlan: string;
  /** Where Sales / AE should be looped in (expansion calls) */
  aeInvolvement?: string;
}

export interface Task {
  id: string;
  title: string;
  accountId: string;
  owner: string;
  deadline: string;
  milestoneTag: string;
  column: TaskColumn;
}

export interface PersistedState {
  emails: Pick<InboxEmail, "id" | "status" | "aiDraft">[];
  tasks: Pick<Task, "id" | "column">[];
  accountNotes: Record<string, string>;
  customTasks: Task[];
}

export interface AppState {
  accounts: Account[];
  meetings: Meeting[];
  emails: InboxEmail[];
  gongCalls: GongCall[];
  tasks: Task[];
}

export interface TaskPrefill {
  title: string;
  accountId: string;
  milestoneTag: string;
}
