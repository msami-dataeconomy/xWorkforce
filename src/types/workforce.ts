export type AgentStatus = 'Active' | 'Executing' | 'Awaiting Approval' | 'Exception' | 'Idle' | 'Paused';

export type TimeRange = '24h' | '7d' | '30d' | '90d';

export type EconomicsGranularity = 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly';

export type NavSectionId =
  | 'command-center'
  | 'activity'
  | 'notifications'
  | 'approvals'
  | 'digital-employees'
  | 'teams'
  | 'marketplace'
  | 'builder'
  | 'skills'
  | 'workflow-studio'
  | 'xautopilot'
  | 'xrecruit'
  | 'xvoice'
  | 'xsupport'
  | 'xsales'
  | 'xdocs'
  | 'xfinance'
  | 'xit'
  | 'xknowledge'
  | 'xmodernize'
  | 'xdiscover'
  | 'xaivalue'
  | 'xtwin'
  | 'xcontrol'
  | 'policies'
  | 'models'
  | 'evaluations'
  | 'audit'
  | 'security'
  | 'integrations'
  | 'org-settings'
  | 'billing'
  | 'dev-console';

export interface ExecutionTraceEntry {
  timestamp: string;
  message: string;
  level: 'info' | 'warn' | 'error' | 'success';
}

export interface DigitalEmployee {
  id: string;
  code: string;
  name: string;
  module: string;
  department: string;
  status: AgentStatus;
  workload: number;
  tasks: number;
  successRate: number;
  interventionRate: number;
  monthlyCost: number;
  monthlyBudget: number;
  lastActivity: string;
  iconKey: 'hexagon' | 'diamond' | 'circle-dot' | 'triangle' | 'square' | 'pentagon' | 'octagon' | 'box' | 'shield';
  model: string;
  avgLatency: string;
  traces: ExecutionTraceEntry[];
  description: string;
}

export interface TopologyNode {
  id: string;
  department: string;
  agentName: string;
  shortTitle: string;
  status: AgentStatus;
  load: number;
  subtitle: string;
  agentCount: number;
  gridPosition: 0 | 1 | 2 | 3 | 5 | 6 | 7 | 8; // 4 is center xWorkforce Core
  lineColor: string;
  lineOpacity: number;
  animated: boolean;
}

export type FeedCategory = 'executions' | 'approvals' | 'errors' | 'security';

export interface IntelligenceEvent {
  id: string;
  agentName: string;
  linkedAgentName: string;
  timestamp: string;
  description: string;
  badgeLabel: 'Exception' | 'Approval' | 'Completed' | 'Escalated' | 'Blocked';
  badgeTone: 'error' | 'warning' | 'success' | 'primary';
  workflowId: string;
  department: string;
  category: FeedCategory;
  actionLabel: 'Inspect' | 'Review' | 'Trace' | 'Audit';
}

export interface PendingApproval {
  id: string;
  title: string;
  department: string;
  agentName: string;
  workflowId: string;
  priority: 'High' | 'Medium';
  amountOrScope: string;
  requestedAt: string;
  summary: string;
  status: 'pending' | 'approved' | 'rejected' | 'escalated';
}

export interface WorkflowFailure {
  id: string;
  workflowId: string;
  title: string;
  agentName: string;
  department: string;
  errorCode: string;
  detail: string;
  occurredAt: string;
  resolved: boolean;
}

export interface EvaluationReview {
  id: string;
  suiteName: string;
  department: string;
  dueLabel: string;
  accuracyScore: number;
  fairnessScore: number;
  driftStatus: 'Nominal' | 'Watch' | 'Action Required';
  status: 'pending' | 'completed';
}

export interface EconomicsPoint {
  label: string;
  businessValue: number;
  financialSavings: number;
  operatingCost: number;
}

export interface EconomicsDataset {
  points: EconomicsPoint[];
  totalBusinessValue: number;
  totalFinancialSavings: number;
  totalOperatingCost: number;
  costPerWorkflow: string;
  humanIntervention: string;
  taskCompletion: string;
  avgExecution: string;
  valueToCostRatio: string;
}

export interface DepartmentUtilizationItem {
  department: string;
  utilization: number;
  colorClass: string;
  activeWorkflows: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  severity: 'error' | 'warning' | 'info' | 'success';
  read: boolean;
  targetSection?: NavSectionId;
}

export interface WorkflowPipeline {
  id: string;
  name: string;
  department: string;
  trigger: string;
  agentsInvolved: string[];
  runs30d: number;
  successRate: number;
  avgDuration: string;
  status: 'Active' | 'Paused' | 'Attention';
}
