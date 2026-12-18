import React from 'react';
import { ArrowLeft, Plus, ShieldCheck } from 'lucide-react';
import { SECTION_LABELS } from '../data/workforceData';
import {
  DigitalEmployee,
  EvaluationReview,
  IntelligenceEvent,
  NavSectionId,
  NotificationItem,
  PendingApproval,
  WorkflowPipeline,
} from '../types/workforce';
import { WorkforceDirectory } from './WorkforceDirectory';

interface ModuleWorkspaceProps {
  section: NavSectionId;
  onBackToCommandCenter: () => void;
  agents: DigitalEmployee[];
  events: IntelligenceEvent[];
  approvals: PendingApproval[];
  notifications: NotificationItem[];
  evaluations: EvaluationReview[];
  workflows: WorkflowPipeline[];
  onSelectAgent: (agent: DigitalEmployee) => void;
  onBulkUpdateStatus: (ids: string[], status: DigitalEmployee['status']) => void;
  onResolveApproval: (id: string, decision: 'approved' | 'rejected') => void;
  onMarkNotificationRead: (id: string) => void;
  onCompleteEvaluation: (id: string) => void;
  onOpenDeployModal: () => void;
  onOpenCreateWorkflowModal: () => void;
}

export const ModuleWorkspace: React.FC<ModuleWorkspaceProps> = ({
  section,
  onBackToCommandCenter,
  agents,
  events,
  approvals,
  notifications,
  evaluations,
  workflows,
  onSelectAgent,
  onBulkUpdateStatus,
  onResolveApproval,
  onMarkNotificationRead,
  onCompleteEvaluation,
  onOpenDeployModal,
  onOpenCreateWorkflowModal,
}) => {
  const meta = SECTION_LABELS[section];

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <section className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToCommandCenter}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Command Center
            </button>
            <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
              {meta.group}
            </span>
          </div>
          <h1 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background mt-1">
            {meta.label}
          </h1>
          <p className="font-body text-body-lg text-light-text-secondary dark:text-dark-text-secondary">
            {meta.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCreateWorkflowModal}
            className="inline-flex items-center gap-2 h-9 px-3.5 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border font-label text-label-lg text-light-on-surface dark:text-dark-on-surface"
          >
            Create Workflow
          </button>
          <button
            type="button"
            onClick={onOpenDeployModal}
            className="inline-flex items-center gap-2 h-9 px-3.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90"
          >
            <Plus className="w-4 h-4" />
            Deploy Agent
          </button>
        </div>
      </section>

      {/* Approvals View */}
      {section === 'approvals' && (
        <section className="rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border divide-y divide-light-border dark:divide-dark-border">
          {approvals.map((item) => (
            <div key={item.id} className="p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-col gap-1 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-mono-sm px-2 py-0.5 rounded bg-warning-container text-on-warning-container">
                    {item.id}
                  </span>
                  <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                    {item.title}
                  </span>
                  <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
                    · {item.amountOrScope}
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
                  {item.summary}
                </p>
                <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
                  {item.agentName} · {item.department} · {item.workflowId}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {item.status === 'pending' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onResolveApproval(item.id, 'rejected')}
                      className="px-3 py-1.5 rounded border border-light-border dark:border-dark-border text-error font-label text-label-sm hover:border-error"
                    >
                      Reject
                    </button>
                    <button
                      type="button"
                      onClick={() => onResolveApproval(item.id, 'approved')}
                      className="px-3 py-1.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm"
                    >
                      Approve
                    </button>
                  </>
                ) : (
                  <span className="px-2.5 py-1 rounded bg-success-container text-on-success-container font-mono text-mono-sm capitalize">
                    {item.status}
                  </span>
                )}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Activity Center */}
      {section === 'activity' && (
        <section className="rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border divide-y divide-light-border dark:divide-dark-border">
          {events.map((evt) => (
            <div key={evt.id} className="p-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                    {evt.agentName}
                  </span>
                  <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
                    {evt.workflowId} · {evt.department}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-text-secondary dark:text-dark-text-secondary mt-0.5">
                  {evt.description}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary tabular-nums">
                  {evt.timestamp}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const found = agents.find((a) => a.name === evt.linkedAgentName);
                    if (found) onSelectAgent(found);
                  }}
                  className="px-2.5 py-1 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border font-label text-label-sm text-light-primary dark:text-dark-primary"
                >
                  {evt.actionLabel}
                </button>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Notifications View */}
      {section === 'notifications' && (
        <section className="rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border divide-y divide-light-border dark:divide-dark-border">
          {notifications.map((n) => (
            <div key={n.id} className="p-4 flex items-center justify-between gap-4">
              <div>
                <div className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  {n.title}
                </div>
                <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary mt-0.5">
                  {n.detail}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
                  {n.timestamp}
                </span>
                {!n.read && (
                  <button
                    type="button"
                    onClick={() => onMarkNotificationRead(n.id)}
                    className="px-2.5 py-1 rounded border border-light-border dark:border-dark-border font-label text-label-sm text-light-primary dark:text-dark-primary"
                  >
                    Mark read
                  </button>
                )}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Evaluations View */}
      {section === 'evaluations' && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {evaluations.map((ev) => (
            <article
              key={ev.id}
              className="rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-4 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                    {ev.id} · {ev.department}
                  </span>
                  <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
                    {ev.dueLabel}
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  {ev.suiteName}
                </h3>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="p-2.5 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border">
                    <div className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
                      Accuracy
                    </div>
                    <div className="font-mono text-mono-md text-success tabular-nums">
                      {ev.accuracyScore}%
                    </div>
                  </div>
                  <div className="p-2.5 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border">
                    <div className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
                      Fairness
                    </div>
                    <div className="font-mono text-mono-md text-light-secondary dark:text-dark-secondary tabular-nums">
                      {ev.fairnessScore}%
                    </div>
                  </div>
                </div>
              </div>
              <button
                type="button"
                disabled={ev.status === 'completed'}
                onClick={() => onCompleteEvaluation(ev.id)}
                className="w-full py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md disabled:opacity-50"
              >
                {ev.status === 'completed' ? 'Benchmark Signed Off' : 'Approve Benchmark'}
              </button>
            </article>
          ))}
        </section>
      )}

      {/* Workflow Studio / Orchestration Table */}
      {(section === 'workflow-studio' ||
        section === 'xautopilot' ||
        section === 'xfinance' ||
        section === 'xrecruit' ||
        section === 'xdocs' ||
        section === 'xsupport' ||
        section === 'xsales' ||
        section === 'xvoice' ||
        section === 'xit' ||
        section === 'xknowledge' ||
        section === 'xmodernize') && (
        <section className="rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border overflow-hidden">
          <div className="px-4 py-3 border-b border-light-border dark:border-dark-border flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Active Orchestration Pipelines
            </h2>
            <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary tabular-nums">
              {workflows.length} pipelines
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-elevated dark:bg-dark-surface-elevated border-b border-light-border dark:border-dark-border">
                <tr>
                  <th className="px-4 py-2.5 font-label text-label-md text-light-text-secondary dark:text-dark-text-secondary">
                    Pipeline
                  </th>
                  <th className="px-4 py-2.5 font-label text-label-md text-light-text-secondary dark:text-dark-text-secondary">
                    Department
                  </th>
                  <th className="px-4 py-2.5 font-label text-label-md text-light-text-secondary dark:text-dark-text-secondary">
                    Trigger
                  </th>
                  <th className="px-4 py-2.5 text-right font-label text-label-md text-light-text-secondary dark:text-dark-text-secondary">
                    30d Runs
                  </th>
                  <th className="px-4 py-2.5 text-right font-label text-label-md text-light-text-secondary dark:text-dark-text-secondary">
                    Success
                  </th>
                  <th className="px-4 py-2.5 text-right font-label text-label-md text-light-text-secondary dark:text-dark-text-secondary">
                    Avg. Duration
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-border dark:divide-dark-border">
                {workflows.map((wf) => (
                  <tr
                    key={wf.id}
                    className="hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated"
                  >
                    <td className="px-4 py-3">
                      <div className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                        {wf.name}
                      </div>
                      <div className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
                        {wf.id}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-body text-body-md text-light-text-secondary dark:text-dark-text-secondary">
                      {wf.department}
                    </td>
                    <td className="px-4 py-3 font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
                      {wf.trigger}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-mono-md tabular-nums">
                      {wf.runs30d.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-mono-md text-success tabular-nums">
                      {wf.successRate.toFixed(1)}%
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-mono-md tabular-nums">
                      {wf.avgDuration}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Governance / Admin / Intelligence Policy Summary */}
      {(section === 'xcontrol' ||
        section === 'policies' ||
        section === 'audit' ||
        section === 'security' ||
        section === 'models' ||
        section === 'integrations' ||
        section === 'billing' ||
        section === 'org-settings' ||
        section === 'dev-console' ||
        section === 'xdiscover' ||
        section === 'xaivalue' ||
        section === 'xtwin') && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col gap-1">
            <div className="flex items-center gap-2 text-success font-label text-label-md">
              <ShieldCheck className="w-4 h-4" />
              Policy Enforcement Active
            </div>
            <div className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums mt-1">
              100% Guarded
            </div>
            <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
              All {agents.length} monitored agent runtimes enforce PII egress rules and spend caps.
            </p>
          </div>
          <div className="p-4 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col gap-1">
            <div className="font-label text-label-md text-light-text-secondary dark:text-dark-text-secondary">
              Monthly Spend Allocation
            </div>
            <div className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums mt-1">
              ${agents.reduce((s, a) => s + a.monthlyCost, 0).toLocaleString()}
            </div>
            <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
              Across active enterprise inference endpoints and ERP connectors.
            </p>
          </div>
          <div className="p-4 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col gap-1">
            <div className="font-label text-label-md text-light-text-secondary dark:text-dark-text-secondary">
              Compliance & Audit Trail
            </div>
            <div className="font-headline text-headline-lg text-light-primary dark:text-dark-primary tabular-nums mt-1">
              SOC2 Type II
            </div>
            <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
              Every tool call, approval signature, and model trace is cryptographically retained.
            </p>
          </div>
        </section>
      )}

      {/* Always include filtered Workforce Directory below module context for quick agent management */}
      {section !== 'approvals' && section !== 'activity' && section !== 'notifications' && (
        <WorkforceDirectory
          agents={agents}
          totalDeployedCount={48 + (agents.length - 15)}
          selectedDepartmentFilter={null}
          onSelectAgent={onSelectAgent}
          onBulkUpdateStatus={onBulkUpdateStatus}
        />
      )}
    </div>
  );
};
