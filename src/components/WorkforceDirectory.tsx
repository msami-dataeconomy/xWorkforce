import React, { useMemo, useState } from 'react';
import {
  Box,
  CircleDot,
  Columns3,
  Diamond,
  Hexagon,
  Octagon,
  Pentagon,
  Search,
  Shield,
  Square,
  Triangle,
} from 'lucide-react';
import { AgentStatus, DigitalEmployee } from '../types/workforce';

interface WorkforceDirectoryProps {
  agents: DigitalEmployee[];
  totalDeployedCount: number;
  selectedDepartmentFilter: string | null;
  onSelectAgent: (agent: DigitalEmployee) => void;
  onBulkUpdateStatus: (ids: string[], status: AgentStatus) => void;
}

type SavedView = 'all' | 'attention' | 'cost';

interface ColumnVisibility {
  department: boolean;
  status: boolean;
  workload: boolean;
  tasks: boolean;
  success: boolean;
  intervention: boolean;
  cost: boolean;
  lastActivity: boolean;
}

const PAGE_SIZE = 9;

export const WorkforceDirectory: React.FC<WorkforceDirectoryProps> = ({
  agents,
  totalDeployedCount,
  selectedDepartmentFilter,
  onSelectAgent,
  onBulkUpdateStatus,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [savedView, setSavedView] = useState<SavedView>('all');
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [columnsOpen, setColumnsOpen] = useState(false);
  const [visibleCols, setVisibleCols] = useState<ColumnVisibility>({
    department: true,
    status: true,
    workload: true,
    tasks: true,
    success: true,
    intervention: true,
    cost: true,
    lastActivity: true,
  });

  const filteredAgents = useMemo(() => {
    let list = [...agents];

    if (selectedDepartmentFilter) {
      list = list.filter((a) => a.department === selectedDepartmentFilter);
    }

    if (savedView === 'attention') {
      list = list.filter(
        (a) =>
          a.status === 'Exception' ||
          a.status === 'Awaiting Approval' ||
          a.monthlyCost / a.monthlyBudget >= 0.85
      );
    } else if (savedView === 'cost') {
      list.sort((a, b) => b.monthlyCost - a.monthlyCost);
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.code.toLowerCase().includes(q) ||
          a.department.toLowerCase().includes(q) ||
          a.module.toLowerCase().includes(q) ||
          a.status.toLowerCase().includes(q)
      );
    }

    return list;
  }, [agents, selectedDepartmentFilter, savedView, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredAgents.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedAgents = filteredAgents.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const allOnPageSelected =
    pagedAgents.length > 0 && pagedAgents.every((a) => selectedIds.includes(a.id));

  const toggleAllOnPage = () => {
    if (allOnPageSelected) {
      const pageIds = new Set(pagedAgents.map((a) => a.id));
      setSelectedIds((prev) => prev.filter((id) => !pageIds.has(id)));
    } else {
      const merged = new Set([...selectedIds, ...pagedAgents.map((a) => a.id)]);
      setSelectedIds(Array.from(merged));
    }
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleExportCsv = () => {
    const rowsToExport =
      selectedIds.length > 0
        ? agents.filter((a) => selectedIds.includes(a.id))
        : filteredAgents;
    const header = 'Code,Name,Department,Status,Workload%,Tasks,Success%,Intervention%,MonthlyCost\n';
    const body = rowsToExport
      .map(
        (a) =>
          `"${a.code}","${a.name}","${a.department}","${a.status}",${a.workload},${a.tasks},${a.successRate},${a.interventionRate},${a.monthlyCost}`
      )
      .join('\n');
    const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'xworkforce-digital-employees.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const renderAgentIcon = (agent: DigitalEmployee) => {
    const iconProps = { className: 'w-4 h-4' };
    switch (agent.iconKey) {
      case 'hexagon':
        return <Hexagon {...iconProps} />;
      case 'diamond':
        return <Diamond {...iconProps} />;
      case 'circle-dot':
        return <CircleDot {...iconProps} />;
      case 'triangle':
        return <Triangle {...iconProps} />;
      case 'square':
        return <Square {...iconProps} />;
      case 'pentagon':
        return <Pentagon {...iconProps} />;
      case 'octagon':
        return <Octagon {...iconProps} />;
      case 'shield':
        return <Shield {...iconProps} />;
      case 'box':
      default:
        return <Box {...iconProps} />;
    }
  };

  const getIconTone = (status: AgentStatus) => {
    if (status === 'Exception') return 'bg-error-container text-on-error-container';
    if (status === 'Awaiting Approval') return 'bg-warning-container text-on-warning-container';
    if (status === 'Executing' || status === 'Active') {
      return 'bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary';
    }
    return 'bg-light-surface-variant dark:bg-dark-surface-variant text-light-text-secondary dark:text-dark-text-secondary';
  };

  const getStatusBadge = (status: AgentStatus) => {
    if (status === 'Exception') {
      return {
        wrapper: 'bg-error-container text-on-error-container',
        dot: 'bg-error',
        label: 'Exception',
      };
    }
    if (status === 'Awaiting Approval') {
      return {
        wrapper: 'bg-warning-container text-on-warning-container',
        dot: 'bg-warning',
        label: 'Approval',
      };
    }
    if (status === 'Paused' || status === 'Idle') {
      return {
        wrapper: 'bg-light-surface-variant dark:bg-dark-surface-variant text-light-text-secondary dark:text-dark-text-secondary',
        dot: 'bg-light-text-muted dark:bg-dark-text-muted',
        label: status,
      };
    }
    return {
      wrapper: 'bg-success-container text-on-success-container',
      dot: 'bg-success',
      label: status,
    };
  };

  const getBarTone = (status: AgentStatus, workload: number) => {
    if (status === 'Exception') return 'bg-error';
    if (status === 'Awaiting Approval') return 'bg-warning';
    if (workload >= 75) return 'bg-light-secondary dark:bg-dark-secondary';
    return 'bg-light-primary dark:bg-dark-primary';
  };

  return (
    <section className="rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col">
      {/* Table Toolbar */}
      <div className="px-4 py-3 border-b border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            Digital Workforce Directory
          </h2>
          <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary tabular-nums">
            Showing {pagedAgents.length} of {totalDeployedCount} agents
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 relative">
          {selectedIds.length > 0 && (
            <div className="flex items-center gap-1.5 mr-2 pr-2 border-r border-light-border dark:border-dark-border">
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                {selectedIds.length} selected
              </span>
              <button
                type="button"
                onClick={() => {
                  onBulkUpdateStatus(selectedIds, 'Paused');
                  setSelectedIds([]);
                }}
                className="px-2 py-1 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border font-label text-label-sm text-light-on-surface dark:text-dark-on-surface hover:border-warning"
              >
                Pause
              </button>
              <button
                type="button"
                onClick={() => {
                  onBulkUpdateStatus(selectedIds, 'Active');
                  setSelectedIds([]);
                }}
                className="px-2 py-1 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border font-label text-label-sm text-light-on-surface dark:text-dark-on-surface hover:border-success"
              >
                Resume
              </button>
              <button
                type="button"
                onClick={handleExportCsv}
                className="px-2 py-1 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
              >
                Export CSV
              </button>
            </div>
          )}

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-light-text-secondary dark:text-dark-text-secondary absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Filter agents..."
              className="pl-8 pr-3 py-1 rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface font-body text-body-sm focus:outline-none focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary"
            />
          </div>

          <select
            aria-label="Saved views"
            value={savedView}
            onChange={(e) => {
              setSavedView(e.target.value as SavedView);
              setPage(1);
            }}
            className="px-2.5 py-1 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface font-label text-label-sm focus:outline-none focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary"
          >
            <option value="all">View: All Deployed</option>
            <option value="attention">View: Needs Attention</option>
            <option value="cost">View: Top Cost Drivers</option>
          </select>

          <button
            type="button"
            onClick={() => setColumnsOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface font-label text-label-sm hover:border-light-primary dark:hover:border-dark-primary"
          >
            <Columns3 className="w-3.5 h-3.5" />
            <span>Columns</span>
          </button>

          {columnsOpen && (
            <div className="absolute right-0 top-9 w-52 rounded-md bg-light-surface dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border shadow-xl z-30 p-2 flex flex-col gap-1">
              <div className="px-2 py-1 font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary border-b border-light-border dark:border-dark-border">
                Visible Columns
              </div>
              {(
                [
                  ['department', 'Department'],
                  ['status', 'Status'],
                  ['workload', 'Workload'],
                  ['tasks', 'Tasks'],
                  ['success', 'Success Rate'],
                  ['intervention', 'Intervention'],
                  ['cost', 'Monthly Cost'],
                  ['lastActivity', 'Last Activity'],
                ] as [keyof ColumnVisibility, string][]
              ).map(([key, label]) => (
                <label
                  key={key}
                  className="flex items-center gap-2 px-2 py-1 rounded hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant cursor-pointer font-body text-body-sm text-light-on-surface dark:text-dark-on-surface"
                >
                  <input
                    type="checkbox"
                    checked={visibleCols[key]}
                    onChange={() =>
                      setVisibleCols((prev) => ({ ...prev, [key]: !prev[key] }))
                    }
                    className="rounded-sm"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-elevated dark:bg-dark-surface-elevated border-b border-light-border dark:border-dark-border">
            <tr>
              <th scope="col" className="w-10 px-4 py-2.5">
                <input
                  type="checkbox"
                  checked={allOnPageSelected}
                  onChange={toggleAllOnPage}
                  aria-label="Select all agents"
                  className="rounded-sm bg-light-surface dark:bg-dark-surface border-light-border dark:border-dark-border"
                />
              </th>
              <th scope="col" className="px-4 py-2.5 font-label text-label-md text-light-text-secondary dark:text-dark-text-secondary">
                Digital Employee
              </th>
              {visibleCols.department && (
                <th scope="col" className="px-4 py-2.5 font-label text-label-md text-light-text-secondary dark:text-dark-text-secondary">
                  Department
                </th>
              )}
              {visibleCols.status && (
                <th scope="col" className="px-4 py-2.5 font-label text-label-md text-light-text-secondary dark:text-dark-text-secondary">
                  Status
                </th>
              )}
              {visibleCols.workload && (
                <th scope="col" className="px-4 py-2.5 font-label text-label-md text-light-text-secondary dark:text-dark-text-secondary">
                  Workload
                </th>
              )}
              {visibleCols.tasks && (
                <th scope="col" className="px-4 py-2.5 text-right font-label text-label-md text-light-text-secondary dark:text-dark-text-secondary">
                  Tasks
                </th>
              )}
              {visibleCols.success && (
                <th scope="col" className="px-4 py-2.5 text-right font-label text-label-md text-light-text-secondary dark:text-dark-text-secondary">
                  Success
                </th>
              )}
              {visibleCols.intervention && (
                <th scope="col" className="px-4 py-2.5 text-right font-label text-label-md text-light-text-secondary dark:text-dark-text-secondary">
                  Intervention
                </th>
              )}
              {visibleCols.cost && (
                <th scope="col" className="px-4 py-2.5 text-right font-label text-label-md text-light-text-secondary dark:text-dark-text-secondary">
                  Monthly Cost
                </th>
              )}
              {visibleCols.lastActivity && (
                <th scope="col" className="px-4 py-2.5 font-label text-label-md text-light-text-secondary dark:text-dark-text-secondary">
                  Last Activity
                </th>
              )}
              <th scope="col" className="px-4 py-2.5 text-right font-label text-label-md text-light-text-secondary dark:text-dark-text-secondary">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-light-border dark:divide-dark-border">
            {pagedAgents.length === 0 ? (
              <tr>
                <td
                  colSpan={11}
                  className="px-4 py-10 text-center font-body text-body-md text-light-text-secondary dark:text-dark-text-secondary"
                >
                  No digital employees match your current filter.
                </td>
              </tr>
            ) : (
              pagedAgents.map((agent) => {
                const badge = getStatusBadge(agent.status);
                return (
                  <tr
                    key={agent.id}
                    className="hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors"
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(agent.id)}
                        onChange={() => toggleRow(agent.id)}
                        aria-label={`Select ${agent.name}`}
                        className="rounded-sm bg-light-surface dark:bg-dark-surface border-light-border dark:border-dark-border"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-7 h-7 rounded flex items-center justify-center shrink-0 ${getIconTone(
                            agent.status
                          )}`}
                        >
                          {renderAgentIcon(agent)}
                        </span>
                        <div>
                          <div className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                            {agent.name}
                          </div>
                          <div className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
                            {agent.code} · {agent.module}
                          </div>
                        </div>
                      </div>
                    </td>
                    {visibleCols.department && (
                      <td className="px-4 py-3 font-body text-body-md text-light-text-secondary dark:text-dark-text-secondary whitespace-nowrap">
                        {agent.department}
                      </td>
                    )}
                    {visibleCols.status && (
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded font-label text-label-sm ${badge.wrapper}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                          {badge.label}
                        </span>
                      </td>
                    )}
                    {visibleCols.workload && (
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 rounded-full bg-light-surface-variant dark:bg-dark-surface-variant overflow-hidden">
                            <div
                              className={`h-full ${getBarTone(agent.status, agent.workload)}`}
                              style={{ width: `${agent.workload}%` }}
                            />
                          </div>
                          <span className="font-mono text-mono-sm tabular-nums">
                            {agent.workload}%
                          </span>
                        </div>
                      </td>
                    )}
                    {visibleCols.tasks && (
                      <td className="px-4 py-3 text-right font-mono text-mono-md tabular-nums">
                        {agent.tasks.toLocaleString()}
                      </td>
                    )}
                    {visibleCols.success && (
                      <td className="px-4 py-3 text-right font-mono text-mono-md tabular-nums">
                        {agent.successRate.toFixed(1)}%
                      </td>
                    )}
                    {visibleCols.intervention && (
                      <td className="px-4 py-3 text-right font-mono text-mono-md tabular-nums">
                        {agent.interventionRate.toFixed(1)}%
                      </td>
                    )}
                    {visibleCols.cost && (
                      <td className="px-4 py-3 text-right font-mono text-mono-md tabular-nums">
                        ${agent.monthlyCost.toLocaleString()}
                      </td>
                    )}
                    {visibleCols.lastActivity && (
                      <td className="px-4 py-3 font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary whitespace-nowrap">
                        {agent.lastActivity}
                      </td>
                    )}
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onSelectAgent(agent)}
                        className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="px-4 py-3 border-t border-light-border dark:border-dark-border flex items-center justify-between">
        <span className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary tabular-nums">
          Page {safePage} of {totalPages} · {totalDeployedCount} total digital employees
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-2.5 py-1 rounded border border-light-border dark:border-dark-border text-light-text-secondary dark:text-dark-text-secondary disabled:opacity-40 font-label text-label-sm hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="px-2.5 py-1 rounded border border-light-border dark:border-dark-border bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-on-surface dark:text-dark-on-surface disabled:opacity-40 font-label text-label-sm hover:border-light-primary dark:hover:border-dark-primary"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
};
