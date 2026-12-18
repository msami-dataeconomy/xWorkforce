import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  Bell,
  BookOpen,
  Box,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  Compass,
  Cpu,
  CreditCard,
  Database,
  FileLock2,
  FileText,
  GitBranch,
  Headphones,
  Landmark,
  Layers,
  Layers2,
  LayoutGrid,
  Lock,
  MoreVertical,
  Network,
  PanelLeftClose,
  PanelLeftOpen,
  PhoneCall,
  Plug,
  ScrollText,
  Server,
  Shield,
  ShieldCheck,
  Sliders,
  Store,
  Terminal,
  TrendingUp,
  UserCheck,
  Wrench,
} from 'lucide-react';
import { ENVIRONMENTS, WORKSPACES } from '../data/workforceData';
import { NavSectionId } from '../types/workforce';

interface SidebarProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
  pendingApprovalsCount: number;
  unreadNotificationsCount: number;
  selectedWorkspaceId: string;
  onSelectWorkspace: (id: string) => void;
  selectedEnvironmentId: string;
  onSelectEnvironment: (id: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavItemConfig {
  id: NavSectionId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: 'notifications' | 'approvals';
}

const OVERVIEW_ITEMS: NavItemConfig[] = [
  { id: 'command-center', label: 'Command Center', icon: LayoutGrid },
  { id: 'activity', label: 'Activity Center', icon: Activity },
  { id: 'notifications', label: 'Notifications', icon: Bell, badge: 'notifications' },
  { id: 'approvals', label: 'Approvals', icon: ShieldCheck, badge: 'approvals' },
];

const WORKFORCE_ITEMS: NavItemConfig[] = [
  { id: 'digital-employees', label: 'Digital Employees', icon: Cpu },
  { id: 'teams', label: 'Workforce Teams', icon: Network },
  { id: 'marketplace', label: 'Agent Marketplace', icon: Store },
  { id: 'builder', label: 'Agent Builder', icon: Sliders },
  { id: 'skills', label: 'Skills & Tools', icon: Wrench },
  { id: 'workflow-studio', label: 'Workflow Studio', icon: GitBranch },
];

const SOLUTIONS_ITEMS: NavItemConfig[] = [
  { id: 'xautopilot', label: 'xAutopilot', icon: Database },
  { id: 'xrecruit', label: 'xRecruit', icon: UserCheck },
  { id: 'xvoice', label: 'xVoice', icon: PhoneCall },
  { id: 'xsupport', label: 'xSupport', icon: Headphones },
  { id: 'xsales', label: 'xSales', icon: TrendingUp },
  { id: 'xdocs', label: 'xDocs', icon: FileText },
  { id: 'xfinance', label: 'xFinance', icon: Landmark },
  { id: 'xit', label: 'xIT', icon: Server },
  { id: 'xknowledge', label: 'xKnowledge', icon: BookOpen },
  { id: 'xmodernize', label: 'xModernize', icon: Layers },
];

const INTELLIGENCE_ITEMS: NavItemConfig[] = [
  { id: 'xdiscover', label: 'xDiscover', icon: Compass },
  { id: 'xaivalue', label: 'xAIValue', icon: BarChart3 },
  { id: 'xtwin', label: 'xTwin', icon: Box },
];

const GOVERNANCE_ITEMS: NavItemConfig[] = [
  { id: 'xcontrol', label: 'xControl', icon: Shield },
  { id: 'policies', label: 'Policies & Permissions', icon: Lock },
  { id: 'models', label: 'Model Management', icon: Layers2 },
  { id: 'evaluations', label: 'Evaluations', icon: CheckCircle2 },
  { id: 'audit', label: 'Audit Trails', icon: ScrollText },
  { id: 'security', label: 'Security & Compliance', icon: FileLock2 },
];

const ADMIN_ITEMS: NavItemConfig[] = [
  { id: 'integrations', label: 'Integrations', icon: Plug },
  { id: 'org-settings', label: 'Organization Settings', icon: Building2 },
  { id: 'billing', label: 'Billing & Usage', icon: CreditCard },
  { id: 'dev-console', label: 'Developer Console', icon: Terminal },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  pendingApprovalsCount,
  unreadNotificationsCount,
  selectedWorkspaceId,
  onSelectWorkspace,
  selectedEnvironmentId,
  onSelectEnvironment,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) => {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    workforce: true,
    solutions: true,
    intelligence: true,
    governance: false,
    admin: false,
  });

  const [workspaceMenuOpen, setWorkspaceMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const currentWorkspace = WORKSPACES.find((w) => w.id === selectedWorkspaceId) ?? WORKSPACES[0];
  const currentEnv = ENVIRONMENTS.find((e) => e.id === selectedEnvironmentId) ?? ENVIRONMENTS[0];

  const toggleGroup = (key: string) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleNavClick = (id: NavSectionId) => {
    onSelectSection(id);
    onCloseMobile();
  };

  const renderNavItem = (item: NavItemConfig) => {
    const Icon = item.icon;
    const isActive = activeSection === item.id;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleNavClick(item.id)}
        title={collapsed ? item.label : undefined}
        className={`w-full flex items-center ${
          collapsed ? 'justify-center px-2' : 'justify-between px-2.5'
        } py-1.5 rounded text-left transition-colors duration-100 whitespace-nowrap ${
          isActive
            ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
            : 'text-light-on-sidebar dark:text-dark-on-sidebar hover:bg-light-surface-variant dark:hover:bg-dark-surface-elevated hover:text-light-on-surface dark:hover:text-dark-on-surface'
        }`}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          <Icon className="w-4 h-4 shrink-0" />
          {!collapsed && <span className="font-label text-label-md truncate">{item.label}</span>}
        </span>

        {!collapsed && item.badge === 'notifications' && (
          <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary tabular-nums">
            {unreadNotificationsCount}
          </span>
        )}
        {!collapsed && item.badge === 'approvals' && pendingApprovalsCount > 0 && (
          <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-warning-container text-on-warning-container border border-warning/30 tabular-nums">
            <span className="font-label text-label-sm">{pendingApprovalsCount}</span>
          </span>
        )}
      </button>
    );
  };

  const renderCollapsibleGroup = (
    groupKey: string,
    title: string,
    items: NavItemConfig[]
  ) => {
    const isOpen = openGroups[groupKey];
    return (
      <div className="flex flex-col gap-0.5">
        {!collapsed ? (
          <button
            type="button"
            onClick={() => toggleGroup(groupKey)}
            className="px-2 py-1 flex items-center justify-between w-full text-left text-light-text-secondary dark:text-dark-text-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
          >
            <span className="font-label text-label-sm uppercase tracking-wider">{title}</span>
            {isOpen ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5" />
            )}
          </button>
        ) : (
          <div className="my-1 border-t border-light-border dark:border-dark-border" />
        )}
        {(isOpen || collapsed) && (
          <div className="flex flex-col gap-0.5">{items.map(renderNavItem)}</div>
        )}
      </div>
    );
  };

  const sidebarContent = (
    <aside
      className={`${
        collapsed ? 'w-16' : 'w-60'
      } shrink-0 h-screen sticky top-0 bg-light-sidebar dark:bg-dark-sidebar border-r border-light-border dark:border-dark-border flex flex-col justify-between transition-all duration-150 select-none z-30`}
    >
      <div className="flex flex-col min-h-0 flex-1">
        {/* Brand Identity */}
        <div
          className={`h-[52px] shrink-0 ${
            collapsed ? 'px-2 justify-center' : 'px-4 justify-between'
          } border-b border-light-border dark:border-dark-border flex items-center gap-2`}
        >
          {!collapsed && (
            <button
              type="button"
              onClick={() => handleNavClick('command-center')}
              className="flex items-center gap-2.5 min-w-0 text-left"
            >
              <div className="w-7 h-7 rounded bg-light-primary dark:bg-dark-primary flex items-center justify-center shrink-0">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="5" height="5" rx="1" stroke="#090B10" strokeWidth="1.6" />
                  <rect x="9" y="9" width="5" height="5" rx="1" stroke="#090B10" strokeWidth="1.6" />
                  <path d="M7 4.5H11.5V9" stroke="#090B10" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M9 11.5H4.5V7" stroke="#090B10" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface leading-tight truncate">
                  xWorkforce
                </span>
                <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary leading-none">
                  DATAECONOMY
                </span>
              </div>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="w-7 h-7 rounded flex items-center justify-center text-light-text-secondary dark:text-dark-text-secondary hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant transition-colors"
          >
            {collapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Workspace & Environment Switcher */}
        {!collapsed && (
          <div className="p-3 border-b border-light-border dark:border-dark-border flex flex-col gap-2 relative">
            <button
              type="button"
              onClick={() => setWorkspaceMenuOpen((v) => !v)}
              className="w-full px-2.5 py-1.5 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex items-center justify-between text-left hover:border-light-primary dark:hover:border-dark-primary transition-colors"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full bg-light-secondary dark:bg-dark-secondary shrink-0" />
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface truncate">
                  {currentWorkspace.name}
                </span>
              </div>
              <ChevronsUpDown className="w-3.5 h-3.5 text-light-text-secondary dark:text-dark-text-secondary shrink-0" />
            </button>

            <div className="flex items-center justify-between px-1">
              <span className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
                Environment
              </span>
              <button
                type="button"
                onClick={() =>
                  onSelectEnvironment(selectedEnvironmentId === 'prod' ? 'staging' : 'prod')
                }
                className="font-mono text-mono-sm text-light-primary dark:text-dark-primary hover:underline"
              >
                {currentEnv.label} · {currentEnv.tag}
              </button>
            </div>

            {workspaceMenuOpen && (
              <div className="absolute left-3 right-3 top-12 z-40 rounded-md bg-light-surface dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border p-1.5 shadow-lg">
                <div className="px-2 py-1 font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
                  Switch Workspace
                </div>
                {WORKSPACES.map((ws) => (
                  <button
                    key={ws.id}
                    type="button"
                    onClick={() => {
                      onSelectWorkspace(ws.id);
                      setWorkspaceMenuOpen(false);
                    }}
                    className={`w-full px-2 py-1.5 rounded text-left flex flex-col transition-colors ${
                      ws.id === selectedWorkspaceId
                        ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                        : 'hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant text-light-on-surface dark:text-dark-on-surface'
                    }`}
                  >
                    <span className="font-label text-label-md">{ws.name}</span>
                    <span className="font-mono text-mono-sm opacity-75">{ws.region}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Navigation Groups */}
        <nav aria-label="Primary navigation" className="p-2.5 flex flex-col gap-4 overflow-y-auto flex-1">
          <div className="flex flex-col gap-0.5">
            {!collapsed && (
              <div className="px-2 py-1 flex items-center justify-between">
                <span className="font-label text-label-sm uppercase tracking-wider text-light-text-secondary dark:text-dark-text-secondary">
                  Overview
                </span>
              </div>
            )}
            {OVERVIEW_ITEMS.map(renderNavItem)}
          </div>

          {renderCollapsibleGroup('workforce', 'Workforce', WORKFORCE_ITEMS)}
          {renderCollapsibleGroup('solutions', 'Business Solutions', SOLUTIONS_ITEMS)}
          {renderCollapsibleGroup('intelligence', 'Intelligence', INTELLIGENCE_ITEMS)}
          {renderCollapsibleGroup('governance', 'Governance', GOVERNANCE_ITEMS)}
          {renderCollapsibleGroup('admin', 'Administration', ADMIN_ITEMS)}
        </nav>
      </div>

      {/* User Profile Footer */}
      <div className="p-3 border-t border-light-border dark:border-dark-border flex items-center justify-between gap-2 relative shrink-0">
        <button
          type="button"
          onClick={() => setProfileMenuOpen((v) => !v)}
          className={`flex items-center gap-2.5 min-w-0 text-left ${
            collapsed ? 'mx-auto' : 'flex-1'
          }`}
        >
          <div className="w-8 h-8 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border flex items-center justify-center shrink-0">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              EV
            </span>
          </div>
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface truncate">
                Elena Vance
              </span>
              <span className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary truncate">
                Chief Operating Officer
              </span>
            </div>
          )}
        </button>
        {!collapsed && (
          <button
            type="button"
            aria-label="Account menu"
            onClick={() => setProfileMenuOpen((v) => !v)}
            className="w-7 h-7 rounded flex items-center justify-center text-light-text-secondary dark:text-dark-text-secondary hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant shrink-0"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
        )}

        {profileMenuOpen && (
          <div className="absolute bottom-14 left-3 right-3 z-40 rounded-md bg-light-surface dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border p-1.5 shadow-lg">
            <button
              type="button"
              onClick={() => {
                handleNavClick('org-settings');
                setProfileMenuOpen(false);
              }}
              className="w-full px-2.5 py-1.5 rounded text-left font-body text-body-sm text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
            >
              Organization Settings
            </button>
            <button
              type="button"
              onClick={() => {
                handleNavClick('billing');
                setProfileMenuOpen(false);
              }}
              className="w-full px-2.5 py-1.5 rounded text-left font-body text-body-sm text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
            >
              Billing & Usage
            </button>
            <button
              type="button"
              onClick={() => {
                handleNavClick('security');
                setProfileMenuOpen(false);
              }}
              className="w-full px-2.5 py-1.5 rounded text-left font-body text-body-sm text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
            >
              Security & Compliance
            </button>
          </div>
        )}
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:block shrink-0">{sidebarContent}</div>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10">{sidebarContent}</div>
        </div>
      )}
    </>
  );
};
