import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import {
  DigitalEmployee,
  PendingApproval,
  WorkflowFailure,
  WorkflowPipeline,
} from '../types/workforce';

interface ApprovalsModalProps {
  open: boolean;
  onClose: () => void;
  approvals: PendingApproval[];
  onResolveApproval: (id: string, decision: 'approved' | 'rejected') => void;
}

export const ApprovalsModal: React.FC<ApprovalsModalProps> = ({
  open,
  onClose,
  approvals,
  onResolveApproval,
}) => {
  if (!open) return null;

  const pending = approvals.filter((a) => a.status === 'pending');

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-light-border dark:border-dark-border flex items-center justify-between">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Human-in-the-Loop Approvals ({pending.length} pending)
            </h2>
            <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
              Authorize or reject gated agent operations with full audit logging.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close approvals modal"
            className="w-8 h-8 rounded border border-light-border dark:border-dark-border flex items-center justify-center text-light-text-secondary dark:text-dark-text-secondary"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 max-h-[65vh] overflow-y-auto flex flex-col gap-3">
          {pending.length === 0 ? (
            <div className="py-8 text-center flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-success-container text-on-success-container flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
              <div className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                All Approval Gates Cleared
              </div>
              <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
                No pending human-in-the-loop authorizations remain in the queue.
              </p>
            </div>
          ) : (
            pending.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border flex flex-col gap-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-mono-sm text-warning px-1.5 py-0.5 rounded bg-warning-container">
                      {item.id}
                    </span>
                    <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      {item.title}
                    </span>
                  </div>
                  <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
                    {item.amountOrScope} · {item.requestedAt}
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
                  {item.summary}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-light-border dark:border-dark-border">
                  <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
                    {item.agentName} · {item.department} · {item.workflowId}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onResolveApproval(item.id, 'rejected')}
                      className="px-3 py-1 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border text-error font-label text-label-sm hover:border-error"
                    >
                      Reject
                    </button>
                    <button
                      type="button"
                      onClick={() => onResolveApproval(item.id, 'approved')}
                      className="px-3 py-1 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm hover:opacity-90"
                    >
                      Approve Gate
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

interface DeployAgentModalProps {
  open: boolean;
  onClose: () => void;
  onDeploy: (agent: DigitalEmployee) => void;
}

export const DeployAgentModal: React.FC<DeployAgentModalProps> = ({
  open,
  onClose,
  onDeploy,
}) => {
  const [name, setName] = useState('Supply Chain Risk Analyst');
  const [department, setDepartment] = useState('Operations');
  const [module, setModule] = useState('xAutopilot');
  const [budget, setBudget] = useState(1600);
  const [model, setModel] = useState('xModel-Reasoner-4');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const codePrefix = department.slice(0, 2).toUpperCase();
    const num = Math.floor(10 + Math.random() * 89);
    const newAgent: DigitalEmployee = {
      id: `agt-${Date.now()}`,
      code: `AGT-${codePrefix}-${num}`,
      name: name.trim(),
      module,
      department,
      status: 'Active',
      workload: 18,
      tasks: 1,
      successRate: 100.0,
      interventionRate: 0.0,
      monthlyCost: 42,
      monthlyBudget: budget,
      lastActivity: 'Just now',
      iconKey: 'hexagon',
      model,
      avgLatency: '4.8s',
      description: `Newly deployed autonomous ${name.trim()} assigned to ${department} via ${module}.`,
      traces: [
        { timestamp: 'Now', message: `provisioned agent runtime (${model})`, level: 'info' },
        { timestamp: 'Now', message: 'guardrail policy POL-108 bound: PASS', level: 'success' },
      ],
    };
    onDeploy(newAgent);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-light-border dark:border-dark-border flex items-center justify-between">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Deploy Digital Employee
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded border border-light-border dark:border-dark-border flex items-center justify-center text-light-text-secondary dark:text-dark-text-secondary"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Agent Role Title
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-3 py-2 rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Department
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="px-3 py-2 rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
              >
                <option>Data Engineering</option>
                <option>Finance</option>
                <option>Human Resources</option>
                <option>Customer Operations</option>
                <option>Document Operations</option>
                <option>Sales</option>
                <option>IT Operations</option>
                <option>Compliance</option>
                <option>Operations</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Solution Module
              </label>
              <select
                value={module}
                onChange={(e) => setModule(e.target.value)}
                className="px-3 py-2 rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
              >
                <option>xAutopilot</option>
                <option>xFinance</option>
                <option>xRecruit</option>
                <option>xSupport</option>
                <option>xDocs</option>
                <option>xSales</option>
                <option>xControl</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Inference Model
              </label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="px-3 py-2 rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
              >
                <option>xModel-Reasoner-4</option>
                <option>xModel-Core-4</option>
                <option>xModel-Fast-4</option>
                <option>xModel-Guard-4</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Monthly FinOps Cap ($)
              </label>
              <input
                type="number"
                min={400}
                max={10000}
                step={100}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="px-3 py-2 rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums"
              />
            </div>
          </div>
        </div>

        <div className="px-5 py-3 border-t border-light-border dark:border-dark-border flex items-center justify-end gap-2 bg-light-surface-elevated dark:bg-dark-surface-elevated">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 rounded border border-light-border dark:border-dark-border font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-1.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md hover:opacity-90"
          >
            Deploy to Production
          </button>
        </div>
      </form>
    </div>
  );
};

interface CreateWorkflowModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (wf: WorkflowPipeline) => void;
}

export const CreateWorkflowModal: React.FC<CreateWorkflowModalProps> = ({
  open,
  onClose,
  onCreate,
}) => {
  const [name, setName] = useState('Automated Treasury Cash-Flow Sweep');
  const [department, setDepartment] = useState('Finance');
  const [trigger, setTrigger] = useState('SAP Webhook Event');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onCreate({
      id: `WF-${Math.floor(9500 + Math.random() * 499)}`,
      name: name.trim(),
      department,
      trigger,
      agentsInvolved: ['Financial Reconciliation Analyst', 'Compliance Investigator'],
      runs30d: 1,
      successRate: 100,
      avgDuration: '8.2s',
      status: 'Active',
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-light-border dark:border-dark-border flex items-center justify-between">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Create Orchestration Workflow
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded border border-light-border dark:border-dark-border flex items-center justify-center text-light-text-secondary dark:text-dark-text-secondary"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Workflow Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-3 py-2 rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Department
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="px-3 py-2 rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
              >
                <option>Finance</option>
                <option>Data Engineering</option>
                <option>Human Resources</option>
                <option>Customer Operations</option>
                <option>Document Operations</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Trigger Source
              </label>
              <select
                value={trigger}
                onChange={(e) => setTrigger(e.target.value)}
                className="px-3 py-2 rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
              >
                <option>SAP Webhook Event</option>
                <option>Kafka DDL Stream</option>
                <option>Scheduled Hourly Cron</option>
                <option>S3 Document Upload</option>
              </select>
            </div>
          </div>
        </div>

        <div className="px-5 py-3 border-t border-light-border dark:border-dark-border flex items-center justify-end gap-2 bg-light-surface-elevated dark:bg-dark-surface-elevated">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 rounded border border-light-border dark:border-dark-border font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-1.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md hover:opacity-90"
          >
            Publish Workflow
          </button>
        </div>
      </form>
    </div>
  );
};

interface BudgetCapModalProps {
  open: boolean;
  onClose: () => void;
  agent: DigitalEmployee;
  onSaveCap: (agentId: string, newCap: number) => void;
}

export const BudgetCapModal: React.FC<BudgetCapModalProps> = ({
  open,
  onClose,
  agent,
  onSaveCap,
}) => {
  const [cap, setCap] = useState(agent.monthlyBudget);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-light-border dark:border-dark-border flex items-center justify-between">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Adjust Monthly FinOps Cap
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded border border-light-border dark:border-dark-border flex items-center justify-center text-light-text-secondary dark:text-dark-text-secondary"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-4">
          <div className="p-3 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border">
            <div className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              {agent.name}
            </div>
            <div className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary mt-0.5 tabular-nums">
              Current Spend: ${agent.monthlyCost.toLocaleString()} / Current Cap: $
              {agent.monthlyBudget.toLocaleString()}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex justify-between font-label text-label-md">
              <span>New Monthly Allocation</span>
              <span className="font-mono tabular-nums text-light-primary dark:text-dark-primary">
                ${cap.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={2200}
              max={5000}
              step={100}
              value={cap}
              onChange={(e) => setCap(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        <div className="px-5 py-3 border-t border-light-border dark:border-dark-border flex items-center justify-end gap-2 bg-light-surface-elevated dark:bg-dark-surface-elevated">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 rounded border border-light-border dark:border-dark-border font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onSaveCap(agent.id, cap);
              onClose();
            }}
            className="px-4 py-1.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md hover:opacity-90"
          >
            Save Allocation
          </button>
        </div>
      </div>
    </div>
  );
};

interface FailureModalProps {
  open: boolean;
  onClose: () => void;
  failures: WorkflowFailure[];
  onRetryAll: () => void;
}

export const FailureInspectorModal: React.FC<FailureModalProps> = ({
  open,
  onClose,
  failures,
  onRetryAll,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-light-border dark:border-dark-border flex items-center justify-between">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Workflow Execution Root Cause Inspector
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded border border-light-border dark:border-dark-border flex items-center justify-center text-light-text-secondary dark:text-dark-text-secondary"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 flex flex-col gap-3">
          {failures.map((f) => (
            <div
              key={f.id}
              className="p-4 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border flex flex-col gap-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  {f.title}
                </span>
                <span
                  className={`px-2 py-0.5 rounded font-mono text-mono-sm ${
                    f.resolved
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-error-container text-on-error-container'
                  }`}
                >
                  {f.resolved ? 'Resolved' : f.errorCode}
                </span>
              </div>
              <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
                {f.detail}
              </p>
              <div className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
                {f.workflowId} · {f.agentName} · {f.occurredAt}
              </div>
            </div>
          ))}
        </div>
        <div className="px-5 py-3 border-t border-light-border dark:border-dark-border flex items-center justify-end gap-2 bg-light-surface-elevated dark:bg-dark-surface-elevated">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 rounded border border-light-border dark:border-dark-border font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onRetryAll();
              onClose();
            }}
            className="px-4 py-1.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md hover:opacity-90"
          >
            Retry Failed Runs
          </button>
        </div>
      </div>
    </div>
  );
};
