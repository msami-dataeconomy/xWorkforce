import React, { useState } from 'react';
import { X } from 'lucide-react';
import { DigitalEmployee } from '../types/workforce';

interface AgentDrawerProps {
  agent: DigitalEmployee | null;
  onClose: () => void;
  onTogglePause: (agentId: string) => void;
  onOpenFullProfile: (agent: DigitalEmployee) => void;
}

export const AgentDrawer: React.FC<AgentDrawerProps> = ({
  agent,
  onClose,
  onTogglePause,
  onOpenFullProfile,
}) => {
  const [expandedProfile, setExpandedProfile] = useState(false);

  if (!agent) return null;

  const budgetPct = Math.round((agent.monthlyCost / agent.monthlyBudget) * 100);

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div className="fixed inset-0 bg-black/40" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-sm sm:w-96 h-full bg-light-surface dark:bg-dark-surface border-l border-light-border dark:border-dark-border flex flex-col justify-between p-5 overflow-y-auto shadow-2xl">
        <div className="flex flex-col gap-4">
          {/* Header */}
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-light-border dark:border-dark-border">
            <div>
              <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                {agent.name}
              </h3>
              <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
                {agent.department} · <span className="font-mono">{agent.code}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="w-8 h-8 rounded border border-light-border dark:border-dark-border flex items-center justify-center text-light-text-secondary dark:text-dark-text-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Runtime Metrics */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border">
              <div className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
                Runtime Status
              </div>
              <div className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface mt-0.5">
                {agent.status}
              </div>
            </div>
            <div className="p-3 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border">
              <div className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
                Current Load
              </div>
              <div className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface mt-0.5 tabular-nums">
                {agent.workload}%
              </div>
            </div>
            <div className="p-3 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border">
              <div className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
                Success Rate
              </div>
              <div className="font-mono text-mono-md text-success mt-0.5 tabular-nums">
                {agent.successRate.toFixed(1)}%
              </div>
            </div>
            <div className="p-3 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border">
              <div className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
                FinOps Budget
              </div>
              <div className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface mt-0.5 tabular-nums">
                ${agent.monthlyCost.toLocaleString()} ({budgetPct}%)
              </div>
            </div>
          </div>

          {/* Description & Model */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Operational Scope
              </span>
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary">
                {agent.model}
              </span>
            </div>
            <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
              {agent.description}
            </p>
          </div>

          {/* Recent Execution Trace */}
          <div className="flex flex-col gap-2">
            <div className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Recent Execution Trace
            </div>
            <div className="p-3 rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary flex flex-col gap-1.5">
              {agent.traces.map((t, idx) => (
                <span
                  key={idx}
                  className={
                    t.level === 'error'
                      ? 'text-error'
                      : t.level === 'warn'
                      ? 'text-warning'
                      : t.level === 'success'
                      ? 'text-success'
                      : ''
                  }
                >
                  [{t.timestamp}] {t.message}
                </span>
              ))}
            </div>
          </div>

          {expandedProfile && (
            <div className="p-3 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border flex flex-col gap-2">
              <div className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Runtime Configuration
              </div>
              <div className="flex justify-between font-body text-body-sm">
                <span className="text-light-text-secondary dark:text-dark-text-secondary">
                  Module
                </span>
                <span className="font-mono">{agent.module}</span>
              </div>
              <div className="flex justify-between font-body text-body-sm">
                <span className="text-light-text-secondary dark:text-dark-text-secondary">
                  Avg. Latency
                </span>
                <span className="font-mono tabular-nums">{agent.avgLatency}</span>
              </div>
              <div className="flex justify-between font-body text-body-sm">
                <span className="text-light-text-secondary dark:text-dark-text-secondary">
                  30d Tasks Completed
                </span>
                <span className="font-mono tabular-nums">{agent.tasks.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-body text-body-sm">
                <span className="text-light-text-secondary dark:text-dark-text-secondary">
                  Intervention Rate
                </span>
                <span className="font-mono tabular-nums">{agent.interventionRate}%</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-4 mt-4 border-t border-light-border dark:border-dark-border flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setExpandedProfile(true);
              onOpenFullProfile(agent);
            }}
            className="flex-1 px-3 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md hover:opacity-90 transition-opacity"
          >
            Open Full Profile
          </button>
          <button
            type="button"
            onClick={() => onTogglePause(agent.id)}
            className="px-3 py-2 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface font-label text-label-md hover:border-light-primary dark:hover:border-dark-primary"
          >
            {agent.status === 'Paused' ? 'Resume' : 'Pause'}
          </button>
        </div>
      </aside>
    </div>
  );
};
