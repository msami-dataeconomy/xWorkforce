import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { SECTION_LABELS } from '../data/workforceData';
import { DigitalEmployee, NavSectionId } from '../types/workforce';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  agents: DigitalEmployee[];
  pendingApprovalsCount: number;
  onSelectAgent: (agent: DigitalEmployee) => void;
  onSelectSection: (section: NavSectionId) => void;
  onOpenDeployModal: () => void;
  onOpenApprovalsModal: () => void;
  onInspectIncident: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  agents,
  pendingApprovalsCount,
  onSelectAgent,
  onSelectSection,
  onOpenDeployModal,
  onOpenApprovalsModal,
  onInspectIncident,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const matchedAgents = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return agents.slice(0, 4);
    return agents
      .filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.department.toLowerCase().includes(q) ||
          a.code.toLowerCase().includes(q) ||
          a.module.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [agents, query]);

  const matchedModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    const entries = Object.entries(SECTION_LABELS) as [
      NavSectionId,
      { group: string; label: string; subtitle: string }
    ][];
    if (!q) return entries.slice(0, 4);
    return entries
      .filter(
        ([id, meta]) =>
          meta.label.toLowerCase().includes(q) ||
          meta.group.toLowerCase().includes(q) ||
          id.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center pt-20 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 border-b border-light-border dark:border-dark-border flex items-center gap-2.5">
          <Search className="w-4 h-4 text-light-text-secondary dark:text-dark-text-secondary shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to agent, workflow, approval, or module..."
            className="w-full bg-transparent border-none text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:ring-0 p-0"
          />
          <button
            type="button"
            onClick={onClose}
            className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary px-1.5 py-0.5 rounded border border-light-border dark:border-dark-border"
          >
            ESC
          </button>
        </div>

        <div className="p-2 max-h-[420px] overflow-y-auto flex flex-col gap-2">
          {/* Quick Actions */}
          <div className="flex flex-col gap-0.5">
            <div className="px-2.5 py-1 font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
              Quick Actions
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenDeployModal();
              }}
              className="w-full px-2.5 py-2 rounded hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated flex items-center justify-between text-left transition-colors"
            >
              <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                Deploy New Digital Employee
              </span>
              <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
                xAgents
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenApprovalsModal();
              }}
              className="w-full px-2.5 py-2 rounded hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated flex items-center justify-between text-left transition-colors"
            >
              <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                Review {pendingApprovalsCount} Pending Approvals
              </span>
              <span className="font-mono text-mono-sm text-warning">xControl</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onInspectIncident();
              }}
              className="w-full px-2.5 py-2 rounded hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated flex items-center justify-between text-left transition-colors"
            >
              <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                Inspect orders_v3 Schema Incident
              </span>
              <span className="font-mono text-mono-sm text-error">xAutopilot</span>
            </button>
          </div>

          {/* Matching Digital Employees */}
          {matchedAgents.length > 0 && (
            <div className="flex flex-col gap-0.5 pt-1 border-t border-light-border dark:border-dark-border">
              <div className="px-2.5 py-1 font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
                Digital Employees
              </div>
              {matchedAgents.map((agent) => (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => {
                    onSelectAgent(agent);
                    onClose();
                  }}
                  className="w-full px-2.5 py-2 rounded hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated flex items-center justify-between text-left transition-colors"
                >
                  <div className="flex flex-col">
                    <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                      {agent.name}
                    </span>
                    <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
                      {agent.code} · {agent.department}
                    </span>
                  </div>
                  <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary flex items-center gap-1">
                    Inspect <ArrowRight className="w-3 h-3" />
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Matching Modules */}
          {matchedModules.length > 0 && (
            <div className="flex flex-col gap-0.5 pt-1 border-t border-light-border dark:border-dark-border">
              <div className="px-2.5 py-1 font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
                Workspace Modules
              </div>
              {matchedModules.map(([id, meta]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    onSelectSection(id);
                    onClose();
                  }}
                  className="w-full px-2.5 py-2 rounded hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated flex items-center justify-between text-left transition-colors"
                >
                  <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                    {meta.label}
                  </span>
                  <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
                    {meta.group}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
