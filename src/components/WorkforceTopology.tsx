import React, { useState } from 'react';
import { Cpu, Minus, Plus } from 'lucide-react';
import { DigitalEmployee, TopologyNode } from '../types/workforce';

interface WorkforceTopologyProps {
  nodes: TopologyNode[];
  agents: DigitalEmployee[];
  totalDeployedCount: number;
  selectedDepartmentFilter: string | null;
  onClearDepartmentFilter: () => void;
  onSelectAgentByName: (agentName: string) => void;
}

type TopologyTab = 'org' | 'dir' | 'graph';
type StatusFilter = 'all' | 'executing' | 'approval' | 'exception' | 'active';

export const WorkforceTopology: React.FC<WorkforceTopologyProps> = ({
  nodes,
  agents,
  totalDeployedCount,
  selectedDepartmentFilter,
  onClearDepartmentFilter,
  onSelectAgentByName,
}) => {
  const [activeTab, setActiveTab] = useState<TopologyTab>('org');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [zoom, setZoom] = useState<number>(100);

  const getStatusForNode = (node: TopologyNode) => {
    const liveAgent = agents.find((a) => a.name === node.agentName);
    return liveAgent ? liveAgent.status : node.status;
  };

  const isNodeHighlighted = (node: TopologyNode) => {
    const status = getStatusForNode(node);
    if (selectedDepartmentFilter && node.department !== selectedDepartmentFilter) {
      return false;
    }
    if (statusFilter === 'all') return true;
    if (statusFilter === 'executing') return status === 'Executing';
    if (statusFilter === 'approval') return status === 'Awaiting Approval';
    if (statusFilter === 'exception') return status === 'Exception';
    if (statusFilter === 'active') return status === 'Active';
    return true;
  };

  const getNodeStyle = (status: string) => {
    if (status === 'Exception') {
      return {
        border: 'border-error/50 hover:border-error',
        dot: 'bg-error',
        subText: 'text-error',
      };
    }
    if (status === 'Awaiting Approval') {
      return {
        border: 'border-warning/50 hover:border-warning',
        dot: 'bg-warning',
        subText: 'text-warning',
      };
    }
    if (status === 'Paused') {
      return {
        border: 'border-light-border dark:border-dark-border opacity-60',
        dot: 'bg-light-text-muted dark:bg-dark-text-muted',
        subText: 'text-light-text-secondary dark:text-dark-text-secondary',
      };
    }
    return {
      border: 'border-light-border dark:border-dark-border hover:border-light-primary dark:hover:border-dark-primary',
      dot: status === 'Executing' ? 'bg-light-secondary dark:bg-dark-secondary' : 'bg-success',
      subText:
        status === 'Executing'
          ? 'text-light-secondary dark:text-dark-secondary'
          : 'text-light-primary dark:text-dark-primary',
    };
  };

  const renderNodeByGridPos = (pos: 0 | 1 | 2 | 3 | 5 | 6 | 7 | 8) => {
    const node = nodes.find((n) => n.gridPosition === pos);
    if (!node) return null;
    const liveStatus = getStatusForNode(node);
    const highlighted = isNodeHighlighted(node);
    const style = getNodeStyle(liveStatus);

    return (
      <button
        key={node.id}
        type="button"
        onClick={() => onSelectAgentByName(node.agentName)}
        className={`text-left p-3 rounded-md bg-light-surface dark:bg-dark-surface border ${
          style.border
        } transition-all duration-150 ${
          highlighted ? 'opacity-100' : 'opacity-30'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary truncate">
            {node.department}
          </span>
          <span className={`w-2 h-2 rounded-full shrink-0 ${style.dot}`} />
        </div>
        <div className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface truncate">
          {node.shortTitle}
        </div>
        <div className="mt-1 flex items-center justify-between gap-2">
          <span className={`font-mono text-mono-sm truncate ${style.subText}`}>
            {liveStatus === 'Paused' ? 'Paused' : node.subtitle}
          </span>
          <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary tabular-nums shrink-0">
            {node.agentCount} agents
          </span>
        </div>
      </button>
    );
  };

  const executingCount = agents.filter((a) => a.status === 'Executing').length;
  const approvalCount = agents.filter((a) => a.status === 'Awaiting Approval').length;
  const exceptionCount = agents.filter((a) => a.status === 'Exception').length;

  return (
    <div className="xl:col-span-8 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col overflow-hidden">
      {/* Map Toolbar */}
      <div className="px-4 py-3 border-b border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            Enterprise Workforce Topology
          </h2>
          <div className="inline-flex rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border p-0.5">
            <button
              type="button"
              onClick={() => setActiveTab('org')}
              className={`px-2.5 py-1 rounded-sm font-label text-label-sm whitespace-nowrap transition-colors ${
                activeTab === 'org'
                  ? 'bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-on-surface dark:text-dark-on-surface'
                  : 'text-light-text-secondary dark:text-dark-text-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              Organization Map
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('dir')}
              className={`px-2.5 py-1 rounded-sm font-label text-label-sm whitespace-nowrap transition-colors ${
                activeTab === 'dir'
                  ? 'bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-on-surface dark:text-dark-on-surface'
                  : 'text-light-text-secondary dark:text-dark-text-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              Workforce Directory
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('graph')}
              className={`px-2.5 py-1 rounded-sm font-label text-label-sm whitespace-nowrap transition-colors ${
                activeTab === 'graph'
                  ? 'bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-on-surface dark:text-dark-on-surface'
                  : 'text-light-text-secondary dark:text-dark-text-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              Workflow Graph
            </button>
          </div>
          {selectedDepartmentFilter && (
            <button
              type="button"
              onClick={onClearDepartmentFilter}
              className="px-2 py-0.5 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-mono text-mono-sm hover:opacity-80"
            >
              Dept: {selectedDepartmentFilter} ×
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
            className="px-2.5 py-1 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface font-label text-label-sm focus:outline-none focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary"
          >
            <option value="all">All States ({totalDeployedCount})</option>
            <option value="executing">Executing ({executingCount})</option>
            <option value="approval">Awaiting Approval ({approvalCount})</option>
            <option value="exception">Exceptions ({exceptionCount})</option>
            <option value="active">Active</option>
          </select>

          <div className="inline-flex items-center rounded border border-light-border dark:border-dark-border bg-light-surface-elevated dark:bg-dark-surface-elevated">
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => setZoom((z) => Math.max(85, z - 5))}
              className="p-1.5 text-light-text-secondary dark:text-dark-text-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary border-x border-light-border dark:border-dark-border tabular-nums">
              {zoom}%
            </span>
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => setZoom((z) => Math.min(120, z + 5))}
              className="p-1.5 text-light-text-secondary dark:text-dark-text-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="relative flex-1 min-h-[460px] topology-grid bg-light-background/50 dark:bg-dark-background/70 p-5 flex flex-col justify-between overflow-hidden">
        {activeTab === 'org' && (
          <>
            <div
              className="relative flex-1 flex flex-col justify-center transition-transform duration-150 origin-center"
              style={{ transform: `scale(${zoom / 100})` }}
            >
              {/* SVG Connection Layer */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 800 440"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M400 220 C300 220, 220 95, 130 85" stroke="#5E8BFF" strokeOpacity="0.45" strokeWidth="1.5" fill="none" className="flow-line" />
                <path d="M400 220 C400 140, 400 110, 400 72" stroke="#FBBF24" strokeOpacity="0.55" strokeWidth="1.5" fill="none" className="flow-line" />
                <path d="M400 220 C500 220, 580 95, 670 85" stroke="#F87171" strokeOpacity="0.6" strokeWidth="1.5" fill="none" className="flow-line" />
                <path d="M400 220 C270 220, 200 220, 125 220" stroke="#35D0BA" strokeOpacity="0.5" strokeWidth="1.5" fill="none" className="flow-line" />
                <path d="M400 220 C530 220, 600 220, 675 220" stroke="#5E8BFF" strokeOpacity="0.45" strokeWidth="1.5" fill="none" className="flow-line" />
                <path d="M400 220 C300 220, 220 345, 130 355" stroke="#5E8BFF" strokeOpacity="0.45" strokeWidth="1.5" fill="none" className="flow-line" />
                <path d="M400 220 C400 300, 400 330, 400 368" stroke="#34D399" strokeOpacity="0.45" strokeWidth="1.5" fill="none" />
                <path d="M400 220 C500 220, 580 345, 670 355" stroke="#35D0BA" strokeOpacity="0.5" strokeWidth="1.5" fill="none" className="flow-line" />
              </svg>

              {/* 3x3 Topology Grid */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center my-auto">
                {renderNodeByGridPos(0)}
                {renderNodeByGridPos(1)}
                {renderNodeByGridPos(2)}
                {renderNodeByGridPos(3)}

                {/* Row 2, Col 2: Central Orchestration Layer */}
                <div className="p-4 rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-primary dark:border-dark-primary flex flex-col items-center text-center gap-1.5">
                  <div className="w-8 h-8 rounded bg-light-primary-container dark:bg-dark-primary-container flex items-center justify-center text-light-primary dark:text-dark-primary">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    xWorkforce Core
                  </div>
                  <div className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
                    Orchestration Layer
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                      {totalDeployedCount} Active
                    </span>
                    <span className="text-light-text-secondary dark:text-dark-text-secondary">·</span>
                    <span className="font-mono text-mono-sm text-success tabular-nums">98.4% SLA</span>
                  </div>
                </div>

                {renderNodeByGridPos(5)}
                {renderNodeByGridPos(6)}
                {renderNodeByGridPos(7)}
                {renderNodeByGridPos(8)}
              </div>
            </div>
          </>
        )}

        {activeTab === 'dir' && (
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-3 my-auto">
            {nodes.map((node) => {
              const liveStatus = getStatusForNode(node);
              const style = getNodeStyle(liveStatus);
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => onSelectAgentByName(node.agentName)}
                  className={`p-3.5 rounded-md bg-light-surface dark:bg-dark-surface border ${style.border} flex items-center justify-between gap-3 text-left transition-colors`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${style.dot}`} />
                      <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface truncate">
                        {node.agentName}
                      </span>
                    </div>
                    <div className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">
                      {node.department} · {node.agentCount} agents · {node.subtitle}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      {node.load}%
                    </div>
                    <div className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
                      load
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {activeTab === 'graph' && (
          <div className="relative z-10 flex-1 flex flex-col justify-center gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 px-2">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Active Cross-Department Orchestration Pipelines
              </span>
              <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
                Click any stage to inspect agent trace
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              {/* Stage 1: Ingestion & Trigger */}
              <div className="flex flex-col gap-3">
                <div className="font-label text-label-sm uppercase tracking-wider text-light-text-secondary dark:text-dark-text-secondary">
                  01. Event Ingestion
                </div>
                <button
                  type="button"
                  onClick={() => onSelectAgentByName('Data Reliability Engineer')}
                  className="p-3 rounded-md bg-light-surface dark:bg-dark-surface border border-error/50 text-left hover:border-error transition-colors"
                >
                  <div className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Snowflake Kafka Stream
                  </div>
                  <div className="font-mono text-mono-sm text-error mt-1">
                    WF-9482 · Schema Drift Detected
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectAgentByName('Document Intelligence Analyst')}
                  className="p-3 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-left hover:border-light-primary dark:hover:border-dark-primary transition-colors"
                >
                  <div className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Claims S3 Bucket
                  </div>
                  <div className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary mt-1">
                    WF-9458 · 28 Packets Validated
                  </div>
                </button>
              </div>

              {/* Stage 2: Policy & Reasoning */}
              <div className="flex flex-col gap-3">
                <div className="font-label text-label-sm uppercase tracking-wider text-light-text-secondary dark:text-dark-text-secondary">
                  02. Policy & Orchestration
                </div>
                <button
                  type="button"
                  onClick={() => onSelectAgentByName('Compliance Investigator')}
                  className="p-4 rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-primary dark:border-dark-primary text-left"
                >
                  <div className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    xControl Guardrail Router
                  </div>
                  <div className="font-mono text-mono-sm text-success mt-1">
                    POL-108 Active · PII Egress Guard
                  </div>
                  <div className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">
                    14.2s avg hop latency
                  </div>
                </button>
              </div>

              {/* Stage 3: Human Gate & Settlement */}
              <div className="flex flex-col gap-3">
                <div className="font-label text-label-sm uppercase tracking-wider text-light-text-secondary dark:text-dark-text-secondary">
                  03. Approval & Execution
                </div>
                <button
                  type="button"
                  onClick={() => onSelectAgentByName('Financial Reconciliation Analyst')}
                  className="p-3 rounded-md bg-light-surface dark:bg-dark-surface border border-warning/50 text-left hover:border-warning transition-colors"
                >
                  <div className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    SAP Ledger #402 Gate
                  </div>
                  <div className="font-mono text-mono-sm text-warning mt-1">
                    #AP-402 · Awaiting Sign-Off
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectAgentByName('Talent Acquisition Specialist')}
                  className="p-3 rounded-md bg-light-surface dark:bg-dark-surface border border-warning/50 text-left hover:border-warning transition-colors"
                >
                  <div className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    REQ-882 Shortlist Release
                  </div>
                  <div className="font-mono text-mono-sm text-warning mt-1">
                    #AP-407 · 6 Finalists Queued
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Topology Legend */}
        <div className="relative z-10 mt-4 pt-3 border-t border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
              <span className="w-2 h-2 rounded-full bg-success" />
              Active
            </span>
            <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
              <span className="w-2 h-2 rounded-full bg-light-primary dark:bg-dark-primary" />
              Executing
            </span>
            <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
              <span className="w-2 h-2 rounded-full bg-warning" />
              Awaiting Approval
            </span>
            <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
              <span className="w-2 h-2 rounded-full bg-error" />
              Exception
            </span>
            <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
              <span className="w-2 h-2 rounded-full bg-light-text-muted dark:bg-dark-text-muted" />
              Idle
            </span>
          </div>
          <span className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
            Select any node to inspect runtime trace
          </span>
        </div>
      </div>
    </div>
  );
};
