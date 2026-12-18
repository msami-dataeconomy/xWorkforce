import React from 'react';
import { TIME_RANGE_MULTIPLIERS, WORKSPACES } from '../data/workforceData';
import { TimeRange } from '../types/workforce';

interface PerformanceStripProps {
  timeRange: TimeRange;
  workspaceId: string;
  totalDeployedCount: number;
}

export const PerformanceStrip: React.FC<PerformanceStripProps> = ({
  timeRange,
  workspaceId,
  totalDeployedCount,
}) => {
  const base = TIME_RANGE_MULTIPLIERS[timeRange];
  const ws = WORKSPACES.find((w) => w.id === workspaceId) ?? WORKSPACES[0];
  const scale = ws.agentScale;

  const deployedCount = Math.max(12, Math.round(totalDeployedCount * scale));
  const workflowsCount = Math.round(base.workflows * scale);
  const capacityHours = Math.round(base.capacityHours * scale);
  const aiCost = Math.round(base.aiCost * scale);
  const netValue = Math.round(base.netValue * scale);

  return (
    <section
      aria-label="Executive performance metrics"
      className="rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border"
    >
      <div className="px-4 py-2 border-b border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-2">
        <span className="font-label text-label-sm uppercase tracking-wider text-light-text-secondary dark:text-dark-text-secondary">
          Executive Performance Strip · {base.label}
        </span>
        <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
          {ws.name} · Synthetic Telemetry
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 divide-y md:divide-y-0 md:divide-x divide-light-border dark:divide-dark-border">
        {/* Metric 1 */}
        <div className="p-4 flex flex-col gap-1">
          <span className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
            Deployed Digital Employees
          </span>
          <div className="flex items-center justify-between gap-2">
            <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {deployedCount}
            </span>
            <span className="font-mono text-mono-sm text-success tabular-nums">+6 MoM</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="p-4 flex flex-col gap-1">
          <span className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
            Completed Workflows
          </span>
          <div className="flex items-center justify-between gap-2">
            <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {workflowsCount.toLocaleString()}
            </span>
            <span className="font-mono text-mono-sm text-success tabular-nums">
              {base.workflowsDelta}
            </span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="p-4 flex flex-col gap-1">
          <span className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
            Task Success Rate
          </span>
          <div className="flex items-center justify-between gap-2">
            <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {base.successRate.toFixed(1)}%
            </span>
            <span className="font-mono text-mono-sm text-success tabular-nums">
              {base.successDelta}
            </span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="p-4 flex flex-col gap-1">
          <span className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
            Est. Capacity Released
          </span>
          <div className="flex items-center justify-between gap-2">
            <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {capacityHours.toLocaleString()} hrs
            </span>
            <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary tabular-nums">
              {base.capacityDelta}
            </span>
          </div>
        </div>

        {/* Metric 5 */}
        <div className="p-4 flex flex-col gap-1">
          <span className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
            AI Operating Cost
          </span>
          <div className="flex items-center justify-between gap-2">
            <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              ${aiCost.toLocaleString()}
            </span>
            <span className="font-mono text-mono-sm text-success tabular-nums">
              {base.aiCostDelta}
            </span>
          </div>
        </div>

        {/* Metric 6 */}
        <div className="p-4 flex flex-col gap-1">
          <span className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
            Est. Net Business Value
          </span>
          <div className="flex items-center justify-between gap-2">
            <span className="font-headline text-headline-lg text-light-secondary dark:text-dark-secondary tabular-nums">
              ${netValue.toLocaleString()}
            </span>
            <svg width="48" height="18" viewBox="0 0 48 18" fill="none" aria-hidden="true">
              <polyline
                points="1,15 10,13 19,14 28,9 37,6 47,2"
                stroke="#35D0BA"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
