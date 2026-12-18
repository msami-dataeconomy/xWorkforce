import React from 'react';
import { DigitalEmployee, EvaluationReview, PendingApproval, WorkflowFailure } from '../types/workforce';

interface AttentionCenterProps {
  approvals: PendingApproval[];
  failures: WorkflowFailure[];
  budgetAgent: DigitalEmployee;
  evaluations: EvaluationReview[];
  onOpenApprovalsModal: () => void;
  onEscalateApprovals: () => void;
  onInspectFailure: () => void;
  onRetryFailures: () => void;
  onOpenBudgetModal: () => void;
  onTogglePauseBudgetAgent: () => void;
  onOpenEvaluations: () => void;
}

export const AttentionCenter: React.FC<AttentionCenterProps> = ({
  approvals,
  failures,
  budgetAgent,
  evaluations,
  onOpenApprovalsModal,
  onEscalateApprovals,
  onInspectFailure,
  onRetryFailures,
  onOpenBudgetModal,
  onTogglePauseBudgetAgent,
  onOpenEvaluations,
}) => {
  const pendingApprovals = approvals.filter((a) => a.status === 'pending');
  const activeFailures = failures.filter((f) => !f.resolved);
  const pendingEvals = evaluations.filter((e) => e.status === 'pending');
  const budgetPct = Math.round((budgetAgent.monthlyCost / budgetAgent.monthlyBudget) * 100);

  return (
    <section id="attention-center" className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="font-headline text-headline-sm text-light-on-background dark:text-dark-on-background">
          Operational Attention Center
        </h2>
        <span className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
          Actionable governance & runtime items
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Card 1: Pending Approvals */}
        <article className="rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <span
                className={`px-2 py-0.5 rounded font-label text-label-sm ${
                  pendingApprovals.length > 0
                    ? 'bg-warning-container text-on-warning-container'
                    : 'bg-success-container text-on-success-container'
                }`}
              >
                {pendingApprovals.length > 0 ? 'High Priority' : 'Cleared'}
              </span>
              <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary tabular-nums">
                {pendingApprovals.length} items
              </span>
            </div>
            <h3 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              {pendingApprovals.length} pending high-priority approvals
            </h3>
            <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">
              SAP ledger write-off & HR finalist release gates.
            </p>
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-light-border dark:border-dark-border">
            <button
              type="button"
              onClick={onOpenApprovalsModal}
              className="px-2.5 py-1 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm hover:opacity-90 transition-opacity"
            >
              Review & Approve
            </button>
            <button
              type="button"
              onClick={onEscalateApprovals}
              disabled={pendingApprovals.length === 0}
              className="px-2.5 py-1 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface font-label text-label-sm hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant disabled:opacity-40"
            >
              Escalate
            </button>
          </div>
        </article>

        {/* Card 2: Execution Failures */}
        <article className="rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <span
                className={`px-2 py-0.5 rounded font-label text-label-sm ${
                  activeFailures.length > 0
                    ? 'bg-error-container text-on-error-container'
                    : 'bg-success-container text-on-success-container'
                }`}
              >
                {activeFailures.length > 0 ? 'Runtime Error' : 'Nominal'}
              </span>
              <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary tabular-nums">
                {activeFailures.length} runs
              </span>
            </div>
            <h3 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              {activeFailures.length} workflow execution failures
            </h3>
            <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">
              {activeFailures.length > 0 ? (
                <>
                  Snowflake schema mismatch in <span className="font-mono">orders_v3</span>.
                </>
              ) : (
                'All pipeline retries succeeded and schemas are aligned.'
              )}
            </p>
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-light-border dark:border-dark-border">
            <button
              type="button"
              onClick={onInspectFailure}
              className="px-2.5 py-1 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface font-label text-label-sm hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
            >
              Inspect Root Cause
            </button>
            <button
              type="button"
              onClick={onRetryFailures}
              disabled={activeFailures.length === 0}
              className="px-2.5 py-1 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface font-label text-label-sm hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant disabled:opacity-40"
            >
              Retry
            </button>
          </div>
        </article>

        {/* Card 3: FinOps Budget Cap */}
        <article className="rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <span
                className={`px-2 py-0.5 rounded font-label text-label-sm ${
                  budgetPct >= 85
                    ? 'bg-warning-container text-on-warning-container'
                    : 'bg-success-container text-on-success-container'
                }`}
              >
                FinOps Cap
              </span>
              <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary tabular-nums">
                {budgetPct}% used
              </span>
            </div>
            <h3 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              {budgetPct >= 85
                ? '1 agent approaching monthly budget'
                : 'All agent budgets within threshold'}
            </h3>
            <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">
              {budgetAgent.name} at ${budgetAgent.monthlyCost.toLocaleString()} / $
              {budgetAgent.monthlyBudget.toLocaleString()}.
            </p>
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-light-border dark:border-dark-border">
            <button
              type="button"
              onClick={onOpenBudgetModal}
              className="px-2.5 py-1 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface font-label text-label-sm hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
            >
              Adjust Cap
            </button>
            <button
              type="button"
              onClick={onTogglePauseBudgetAgent}
              className="px-2.5 py-1 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface font-label text-label-sm hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
            >
              {budgetAgent.status === 'Paused' ? 'Resume' : 'Pause'}
            </button>
          </div>
        </article>

        {/* Card 4: Governance Evaluations */}
        <article className="rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="px-2 py-0.5 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
                Governance
              </span>
              <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary tabular-nums">
                Due 48h
              </span>
            </div>
            <h3 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              {pendingEvals.length} upcoming evaluation reviews
            </h3>
            <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">
              Quarterly fairness & accuracy benchmarks ready.
            </p>
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-light-border dark:border-dark-border">
            <button
              type="button"
              onClick={onOpenEvaluations}
              className="px-2.5 py-1 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface font-label text-label-sm hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
            >
              Open Evals
            </button>
          </div>
        </article>
      </div>
    </section>
  );
};
