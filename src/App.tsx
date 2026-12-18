import React, { useEffect, useState } from 'react';
import { GitBranch, Plus, ShieldCheck } from 'lucide-react';
import {
  ApprovalsModal,
  BudgetCapModal,
  CreateWorkflowModal,
  DeployAgentModal,
  FailureInspectorModal,
} from './components/ActionModals';
import { AgentDrawer } from './components/AgentDrawer';
import { AttentionCenter } from './components/AttentionCenter';
import { CommandPalette } from './components/CommandPalette';
import { EconomicsAndUtilization } from './components/EconomicsAndUtilization';
import { LiveIntelligencePanel } from './components/LiveIntelligencePanel';
import { ModuleWorkspace } from './components/ModuleWorkspace';
import { PerformanceStrip } from './components/PerformanceStrip';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import {
  INITIAL_APPROVALS,
  INITIAL_DIGITAL_EMPLOYEES,
  INITIAL_EVALUATIONS,
  INITIAL_FAILURES,
  INITIAL_INTELLIGENCE_EVENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_TOPOLOGY_NODES,
  WORKFLOW_PIPELINES,
} from './data/workforceData';
import {
  AgentStatus,
  DigitalEmployee,
  EvaluationReview,
  IntelligenceEvent,
  NavSectionId,
  NotificationItem,
  PendingApproval,
  TimeRange,
  WorkflowFailure,
  WorkflowPipeline,
} from './types/workforce';
import { WorkforceDirectory } from './components/WorkforceDirectory';
import { WorkforceTopology } from './components/WorkforceTopology';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeSection, setActiveSection] = useState<NavSectionId>('command-center');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState('global-ops');
  const [selectedEnvironmentId, setSelectedEnvironmentId] = useState('prod');
  const [timeRange, setTimeRange] = useState<TimeRange>('30d');

  const [agents, setAgents] = useState<DigitalEmployee[]>(INITIAL_DIGITAL_EMPLOYEES);
  const [events, setEvents] = useState<IntelligenceEvent[]>(INITIAL_INTELLIGENCE_EVENTS);
  const [approvals, setApprovals] = useState<PendingApproval[]>(INITIAL_APPROVALS);
  const [failures, setFailures] = useState<WorkflowFailure[]>(INITIAL_FAILURES);
  const [evaluations, setEvaluations] = useState<EvaluationReview[]>(INITIAL_EVALUATIONS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [workflows, setWorkflows] = useState<WorkflowPipeline[]>(WORKFLOW_PIPELINES);

  const [selectedDepartmentFilter, setSelectedDepartmentFilter] = useState<string | null>(null);
  const [inspectedAgent, setInspectedAgent] = useState<DigitalEmployee | null>(null);

  // Modals
  const [cmdPaletteOpen, setCmdPaletteOpen] = useState(false);
  const [approvalsModalOpen, setApprovalsModalOpen] = useState(false);
  const [deployModalOpen, setDeployModalOpen] = useState(false);
  const [workflowModalOpen, setWorkflowModalOpen] = useState(false);
  const [budgetModalOpen, setBudgetModalOpen] = useState(false);
  const [failureModalOpen, setFailureModalOpen] = useState(false);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdPaletteOpen((v) => !v);
      }
      if (e.key === 'Escape') {
        setCmdPaletteOpen(false);
        setApprovalsModalOpen(false);
        setDeployModalOpen(false);
        setWorkflowModalOpen(false);
        setBudgetModalOpen(false);
        setFailureModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const totalDeployedCount = 48 + (agents.length - INITIAL_DIGITAL_EMPLOYEES.length);
  const pendingApprovalsCount = approvals.filter((a) => a.status === 'pending').length;
  const activeFailuresCount = failures.filter((f) => !f.resolved).length;
  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  const budgetAgent =
    agents.find((a) => a.id === 'agt-dc-05') ?? agents[0];

  const handleSelectAgentByName = (name: string) => {
    const found = agents.find((a) => a.name === name);
    if (found) setInspectedAgent(found);
  };

  const handleToggleAgentPause = (agentId: string) => {
    setAgents((prev) =>
      prev.map((a) => {
        if (a.id !== agentId) return a;
        const nextStatus: AgentStatus = a.status === 'Paused' ? 'Active' : 'Paused';
        const updated = { ...a, status: nextStatus, lastActivity: 'Just now' };
        if (inspectedAgent?.id === agentId) {
          setInspectedAgent(updated);
        }
        showToast(`${a.name} is now ${nextStatus}.`);
        return updated;
      })
    );
  };

  const handleBulkUpdateStatus = (ids: string[], status: AgentStatus) => {
    setAgents((prev) =>
      prev.map((a) => (ids.includes(a.id) ? { ...a, status, lastActivity: 'Just now' } : a))
    );
    showToast(`Updated ${ids.length} digital employees to ${status}.`);
  };

  const handleResolveApproval = (id: string, decision: 'approved' | 'rejected') => {
    const target = approvals.find((a) => a.id === id);
    setApprovals((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: decision } : a))
    );
    if (target) {
      setEvents((prev) => [
        {
          id: `evt-${Date.now()}`,
          agentName: target.agentName,
          linkedAgentName: target.agentName,
          timestamp: 'Just now',
          description: `Gate ${target.id} (${target.title}) was ${decision} by Elena Vance.`,
          badgeLabel: decision === 'approved' ? 'Completed' : 'Blocked',
          badgeTone: decision === 'approved' ? 'success' : 'error',
          workflowId: target.workflowId,
          department: target.department,
          category: 'approvals',
          actionLabel: 'Trace',
        },
        ...prev,
      ]);
      showToast(`Approval gate ${target.id} ${decision}.`);
    }
  };

  const handleEscalateApprovals = () => {
    showToast(`Escalated ${pendingApprovalsCount} pending approval gates to VP Finance & Compliance.`);
  };

  const handleRetryFailures = () => {
    setFailures((prev) => prev.map((f) => ({ ...f, resolved: true })));
    setAgents((prev) =>
      prev.map((a) =>
        a.id === 'agt-de-01' ? { ...a, status: 'Executing', lastActivity: 'Just now' } : a
      )
    );
    setEvents((prev) => [
      {
        id: `evt-${Date.now()}`,
        agentName: 'Data Reliability Agent',
        linkedAgentName: 'Data Reliability Engineer',
        timestamp: 'Just now',
        description: 'Retried failed pipelines; orders_v3 ingestion schema aligned.',
        badgeLabel: 'Completed',
        badgeTone: 'success',
        workflowId: 'WF-9482',
        department: 'Data Eng',
        category: 'executions',
        actionLabel: 'Trace',
      },
      ...prev,
    ]);
    showToast('Retried failed workflow runs; pipelines recovered.');
  };

  const handleSaveBudgetCap = (agentId: string, newCap: number) => {
    setAgents((prev) =>
      prev.map((a) => (a.id === agentId ? { ...a, monthlyBudget: newCap } : a))
    );
    showToast(`Updated monthly FinOps budget cap to $${newCap.toLocaleString()}.`);
  };

  const handleDeployAgent = (newAgent: DigitalEmployee) => {
    setAgents((prev) => [newAgent, ...prev]);
    setEvents((prev) => [
      {
        id: `evt-${Date.now()}`,
        agentName: newAgent.name,
        linkedAgentName: newAgent.name,
        timestamp: 'Just now',
        description: `Deployed to ${newAgent.department} (${newAgent.model}) with $${newAgent.monthlyBudget} monthly cap.`,
        badgeLabel: 'Completed',
        badgeTone: 'success',
        workflowId: newAgent.code,
        department: newAgent.department,
        category: 'executions',
        actionLabel: 'Inspect',
      },
      ...prev,
    ]);
    showToast(`Deployed ${newAgent.name} (${newAgent.code}) to production.`);
  };

  const handleCreateWorkflow = (wf: WorkflowPipeline) => {
    setWorkflows((prev) => [wf, ...prev]);
    setEvents((prev) => [
      {
        id: `evt-${Date.now()}`,
        agentName: 'Workflow Studio',
        linkedAgentName: wf.agentsInvolved[0],
        timestamp: 'Just now',
        description: `Published workflow "${wf.name}" on trigger ${wf.trigger}.`,
        badgeLabel: 'Completed',
        badgeTone: 'success',
        workflowId: wf.id,
        department: wf.department,
        category: 'executions',
        actionLabel: 'Trace',
      },
      ...prev,
    ]);
    showToast(`Published workflow ${wf.id}: ${wf.name}.`);
  };

  const handleCompleteEvaluation = (id: string) => {
    setEvaluations((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, status: 'completed' } : ev))
    );
    showToast(`Evaluation benchmark ${id} signed off.`);
  };

  return (
    <div className="min-h-screen flex bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background font-body">
      {/* Left Navigation Sidebar */}
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        pendingApprovalsCount={pendingApprovalsCount}
        unreadNotificationsCount={unreadNotificationsCount}
        selectedWorkspaceId={selectedWorkspaceId}
        onSelectWorkspace={(id) => {
          setSelectedWorkspaceId(id);
          showToast('Switched active enterprise workspace.');
        }}
        selectedEnvironmentId={selectedEnvironmentId}
        onSelectEnvironment={(id) => {
          setSelectedEnvironmentId(id);
          showToast(`Switched environment to ${id === 'prod' ? 'Production · Demo' : 'Staging · Sandbox'}.`);
        }}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          onOpenCommandPalette={() => setCmdPaletteOpen(true)}
          timeRange={timeRange}
          onChangeTimeRange={setTimeRange}
          selectedEnvironmentId={selectedEnvironmentId}
          onToggleEnvironment={() =>
            setSelectedEnvironmentId((prev) => (prev === 'prod' ? 'staging' : 'prod'))
          }
          pendingApprovalsCount={pendingApprovalsCount}
          onOpenApprovalsModal={() => setApprovalsModalOpen(true)}
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          notifications={notifications}
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
          }
          onSelectNotification={(item) => {
            setNotifications((prev) =>
              prev.map((n) => (n.id === item.id ? { ...n, read: true } : n))
            );
            if (item.targetSection) setActiveSection(item.targetSection);
          }}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        />

        <main className="p-4 lg:p-6 flex flex-col gap-6 max-w-[1680px] w-full mx-auto">
          {activeSection === 'command-center' ? (
            <>
              {/* 5A. Executive Introduction */}
              <section className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex flex-col gap-1.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <h1 className="font-headline text-headline-lg text-light-on-background dark:text-dark-on-background">
                      Workforce Command Center
                    </h1>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-success-container text-on-success-container border border-success/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-success" />
                      <span className="font-mono text-mono-sm">Live · Synced 12s ago</span>
                    </span>
                  </div>
                  <p className="font-body text-body-lg text-light-text-secondary dark:text-dark-text-secondary">
                    Real-time intelligence across your enterprise digital workforce.
                  </p>
                  <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                    Your digital workforce completed{' '}
                    <span className="font-mono tabular-nums font-medium">12,486</span> workflows
                    this month.{' '}
                    <span className="text-warning font-medium">
                      {pendingApprovalsCount + activeFailuresCount > 0
                        ? `${pendingApprovalsCount} approvals & ${activeFailuresCount} exceptions`
                        : 'All systems nominal'}
                    </span>{' '}
                    {pendingApprovalsCount + activeFailuresCount > 0
                      ? 'require your attention.'
                      : 'with zero pending escalations.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setApprovalsModalOpen(true)}
                    className="inline-flex items-center justify-center gap-2 h-9 px-3.5 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant transition-colors whitespace-nowrap"
                  >
                    <ShieldCheck className="w-4 h-4 text-warning" aria-hidden="true" />
                    <span className="font-label text-label-lg">View Approvals</span>
                    <span className="px-1.5 rounded bg-warning-container text-on-warning-container font-mono text-mono-sm tabular-nums">
                      {pendingApprovalsCount}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setWorkflowModalOpen(true)}
                    className="inline-flex items-center justify-center gap-2 h-9 px-3.5 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant transition-colors whitespace-nowrap"
                  >
                    <GitBranch className="w-4 h-4" aria-hidden="true" />
                    <span className="font-label text-label-lg">Create Workflow</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeployModalOpen(true)}
                    className="inline-flex items-center justify-center gap-2 h-9 px-3.5 rounded border border-transparent bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 transition-opacity whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span className="font-label text-label-lg">Deploy Agent</span>
                  </button>
                </div>
              </section>

              {/* 5B. Executive Performance Strip */}
              <PerformanceStrip
                timeRange={timeRange}
                workspaceId={selectedWorkspaceId}
                totalDeployedCount={totalDeployedCount}
              />

              {/* 5C. Enterprise Workforce Map + 5D. Live Intelligence Panel */}
              <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
                <WorkforceTopology
                  nodes={INITIAL_TOPOLOGY_NODES}
                  agents={agents}
                  totalDeployedCount={totalDeployedCount}
                  selectedDepartmentFilter={selectedDepartmentFilter}
                  onClearDepartmentFilter={() => setSelectedDepartmentFilter(null)}
                  onSelectAgentByName={handleSelectAgentByName}
                />
                <LiveIntelligencePanel
                  events={events}
                  onInspectEvent={(evt) => {
                    if (evt.category === 'approvals') {
                      setApprovalsModalOpen(true);
                    } else {
                      handleSelectAgentByName(evt.linkedAgentName);
                    }
                  }}
                />
              </section>

              {/* 5E. Workforce Performance & Economics + Department Utilization */}
              <EconomicsAndUtilization
                selectedDepartmentFilter={selectedDepartmentFilter}
                onSelectDepartment={setSelectedDepartmentFilter}
              />

              {/* 5F. Operational Attention Center */}
              <AttentionCenter
                approvals={approvals}
                failures={failures}
                budgetAgent={budgetAgent}
                evaluations={evaluations}
                onOpenApprovalsModal={() => setApprovalsModalOpen(true)}
                onEscalateApprovals={handleEscalateApprovals}
                onInspectFailure={() => setFailureModalOpen(true)}
                onRetryFailures={handleRetryFailures}
                onOpenBudgetModal={() => setBudgetModalOpen(true)}
                onTogglePauseBudgetAgent={() => handleToggleAgentPause(budgetAgent.id)}
                onOpenEvaluations={() => setActiveSection('evaluations')}
              />

              {/* 5G. Digital Workforce Directory */}
              <WorkforceDirectory
                agents={agents}
                totalDeployedCount={totalDeployedCount}
                selectedDepartmentFilter={selectedDepartmentFilter}
                onSelectAgent={(agent) => setInspectedAgent(agent)}
                onBulkUpdateStatus={handleBulkUpdateStatus}
              />
            </>
          ) : (
            <ModuleWorkspace
              section={activeSection}
              onBackToCommandCenter={() => setActiveSection('command-center')}
              agents={agents}
              events={events}
              approvals={approvals}
              notifications={notifications}
              evaluations={evaluations}
              workflows={workflows}
              onSelectAgent={(agent) => setInspectedAgent(agent)}
              onBulkUpdateStatus={handleBulkUpdateStatus}
              onResolveApproval={handleResolveApproval}
              onMarkNotificationRead={(id) =>
                setNotifications((prev) =>
                  prev.map((n) => (n.id === id ? { ...n, read: true } : n))
                )
              }
              onCompleteEvaluation={handleCompleteEvaluation}
              onOpenDeployModal={() => setDeployModalOpen(true)}
              onOpenCreateWorkflowModal={() => setWorkflowModalOpen(true)}
            />
          )}
        </main>
      </div>

      {/* Contextual Agent Details Drawer */}
      <AgentDrawer
        agent={inspectedAgent}
        onClose={() => setInspectedAgent(null)}
        onTogglePause={handleToggleAgentPause}
        onOpenFullProfile={(agent) => {
          showToast(`Loaded full runtime profile for ${agent.name}.`);
        }}
      />

      {/* Command Palette */}
      <CommandPalette
        open={cmdPaletteOpen}
        onClose={() => setCmdPaletteOpen(false)}
        agents={agents}
        pendingApprovalsCount={pendingApprovalsCount}
        onSelectAgent={(agent) => setInspectedAgent(agent)}
        onSelectSection={setActiveSection}
        onOpenDeployModal={() => setDeployModalOpen(true)}
        onOpenApprovalsModal={() => setApprovalsModalOpen(true)}
        onInspectIncident={() => setFailureModalOpen(true)}
      />

      {/* Action Modals */}
      <ApprovalsModal
        open={approvalsModalOpen}
        onClose={() => setApprovalsModalOpen(false)}
        approvals={approvals}
        onResolveApproval={handleResolveApproval}
      />

      <DeployAgentModal
        open={deployModalOpen}
        onClose={() => setDeployModalOpen(false)}
        onDeploy={handleDeployAgent}
      />

      <CreateWorkflowModal
        open={workflowModalOpen}
        onClose={() => setWorkflowModalOpen(false)}
        onCreate={handleCreateWorkflow}
      />

      <BudgetCapModal
        open={budgetModalOpen}
        onClose={() => setBudgetModalOpen(false)}
        agent={budgetAgent}
        onSaveCap={handleSaveBudgetCap}
      />

      <FailureInspectorModal
        open={failureModalOpen}
        onClose={() => setFailureModalOpen(false)}
        failures={failures}
        onRetryAll={handleRetryFailures}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-md bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-primary dark:border-dark-primary shadow-xl font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
