import React, { useState } from 'react';
import {
  Bell,
  ChevronRight,
  HelpCircle,
  Menu,
  Moon,
  Search,
  ShieldAlert,
  Sun,
  X,
} from 'lucide-react';
import { ENVIRONMENTS, SECTION_LABELS } from '../data/workforceData';
import { NavSectionId, NotificationItem, TimeRange } from '../types/workforce';

interface TopBarProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
  onOpenCommandPalette: () => void;
  timeRange: TimeRange;
  onChangeTimeRange: (range: TimeRange) => void;
  selectedEnvironmentId: string;
  onToggleEnvironment: () => void;
  pendingApprovalsCount: number;
  onOpenApprovalsModal: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onSelectNotification: (item: NotificationItem) => void;
  onOpenMobileSidebar: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeSection,
  onSelectSection,
  onOpenCommandPalette,
  timeRange,
  onChangeTimeRange,
  selectedEnvironmentId,
  onToggleEnvironment,
  pendingApprovalsCount,
  onOpenApprovalsModal,
  theme,
  onToggleTheme,
  notifications,
  onMarkAllRead,
  onSelectNotification,
  onOpenMobileSidebar,
}) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  const meta = SECTION_LABELS[activeSection];
  const currentEnv = ENVIRONMENTS.find((e) => e.id === selectedEnvironmentId) ?? ENVIRONMENTS[0];
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="h-[52px] shrink-0 px-4 lg:px-6 bg-light-surface dark:bg-dark-surface border-b border-light-border dark:border-dark-border flex items-center justify-between gap-4 sticky top-0 z-20">
      {/* Left: Mobile Menu + Breadcrumb */}
      <div className="flex items-center gap-2 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
          className="lg:hidden w-8 h-8 rounded border border-light-border dark:border-dark-border flex items-center justify-center text-light-text-secondary dark:text-dark-text-secondary"
        >
          <Menu className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => onSelectSection('command-center')}
          className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface whitespace-nowrap shrink-0"
        >
          xWorkforce
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-light-text-secondary dark:text-dark-text-secondary shrink-0 hidden sm:block" />
        <span className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary whitespace-nowrap shrink-0 hidden sm:inline">
          {meta.group}
        </span>
        <ChevronRight className="w-3.5 h-3.5 text-light-text-secondary dark:text-dark-text-secondary shrink-0" />
        <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface truncate">
          {meta.label}
        </span>
      </div>

      {/* Center: Command Palette Trigger */}
      <button
        type="button"
        onClick={onOpenCommandPalette}
        className="hidden md:flex w-72 lg:w-80 px-3 py-1.5 rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border items-center justify-between text-light-text-secondary dark:text-dark-text-secondary hover:border-light-primary dark:hover:border-dark-primary transition-colors"
      >
        <span className="flex items-center gap-2 truncate">
          <Search className="w-3.5 h-3.5 shrink-0" />
          <span className="font-body text-body-sm truncate">Search agents, workflows, traces...</span>
        </span>
        <kbd className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border shrink-0">
          ⌘K
        </kbd>
      </button>

      {/* Right: Global Controls */}
      <div className="flex items-center gap-2 shrink-0 relative">
        {/* Environment Pill */}
        <button
          type="button"
          onClick={onToggleEnvironment}
          title="Click to switch environment"
          className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border hover:border-light-primary dark:hover:border-dark-primary transition-colors whitespace-nowrap shrink-0"
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              selectedEnvironmentId === 'prod' ? 'bg-success' : 'bg-warning'
            }`}
          />
          <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
            {currentEnv.label}
          </span>
          <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
            · {currentEnv.tag}
          </span>
        </button>

        {/* Time Range */}
        <select
          aria-label="Time range"
          value={timeRange}
          onChange={(e) => onChangeTimeRange(e.target.value as TimeRange)}
          className="px-2.5 py-1 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface font-label text-label-sm focus:outline-none focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary"
        >
          <option value="30d">Last 30 days</option>
          <option value="7d">Last 7 days</option>
          <option value="24h">Last 24 hours</option>
          <option value="90d">Quarter to date</option>
        </select>

        {/* Pending Approvals Indicator */}
        <button
          type="button"
          onClick={onOpenApprovalsModal}
          className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded border transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 ${
            pendingApprovalsCount > 0
              ? 'bg-warning-container text-on-warning-container border-warning/30'
              : 'bg-success-container text-on-success-container border-success/30'
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          <span className="font-label text-label-sm tabular-nums">
            {pendingApprovalsCount} Approvals
          </span>
        </button>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Toggle light or dark theme"
          className="w-8 h-8 rounded bg-transparent border border-light-border dark:border-dark-border flex items-center justify-center text-light-text-secondary dark:text-dark-text-secondary hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications Popover Trigger */}
        <button
          type="button"
          onClick={() => {
            setNotifOpen((v) => !v);
            setHelpOpen(false);
          }}
          aria-label="Notifications"
          className="w-8 h-8 rounded bg-transparent border border-light-border dark:border-dark-border flex items-center justify-center text-light-text-secondary dark:text-dark-text-secondary hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated hover:text-light-on-surface dark:hover:text-dark-on-surface relative transition-colors"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-warning text-on-warning font-mono text-[10px] font-semibold flex items-center justify-center tabular-nums">
              {unreadCount}
            </span>
          )}
        </button>

        {/* Help Button */}
        <button
          type="button"
          onClick={() => {
            setHelpOpen((v) => !v);
            setNotifOpen(false);
          }}
          aria-label="Help and documentation"
          className="w-8 h-8 rounded bg-transparent border border-light-border dark:border-dark-border flex items-center justify-center text-light-text-secondary dark:text-dark-text-secondary hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* Notifications Dropdown */}
        {notifOpen && (
          <div className="absolute right-0 top-11 w-96 max-w-[calc(100vw-2rem)] rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border shadow-xl z-50 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-light-border dark:border-dark-border flex items-center justify-between">
              <span className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                Notifications ({unreadCount} unread)
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onMarkAllRead}
                  className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
                >
                  Mark all read
                </button>
                <button
                  type="button"
                  onClick={() => setNotifOpen(false)}
                  aria-label="Close notifications"
                  className="text-light-text-secondary dark:text-dark-text-secondary"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="max-h-80 overflow-y-auto divide-y divide-light-border dark:divide-dark-border">
              {notifications.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    onSelectNotification(n);
                    setNotifOpen(false);
                  }}
                  className={`w-full p-3 text-left hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors ${
                    !n.read ? 'bg-light-primary-container/20 dark:bg-dark-primary-container/20' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                      {n.title}
                    </span>
                    <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary shrink-0">
                      {n.timestamp}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary mt-0.5">
                    {n.detail}
                  </p>
                </button>
              ))}
            </div>
            <div className="px-4 py-2 border-t border-light-border dark:border-dark-border bg-light-surface-elevated dark:bg-dark-surface-elevated flex justify-end">
              <button
                type="button"
                onClick={() => {
                  onSelectSection('notifications');
                  setNotifOpen(false);
                }}
                className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
              >
                View all notifications
              </button>
            </div>
          </div>
        )}

        {/* Help Popover */}
        {helpOpen && (
          <div className="absolute right-0 top-11 w-80 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border shadow-xl z-50 p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-light-border dark:border-dark-border pb-2">
              <span className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                Command Center Guide
              </span>
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                aria-label="Close help"
                className="text-light-text-secondary dark:text-dark-text-secondary"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-col gap-2 font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
              <div className="flex items-center justify-between">
                <span>Open Command Palette</span>
                <kbd className="font-mono text-mono-sm px-1.5 py-0.5 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border">
                  ⌘K / Ctrl+K
                </kbd>
              </div>
              <div className="flex items-center justify-between">
                <span>Inspect Agent Trace</span>
                <span className="font-mono text-mono-sm">Click any node or row</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Human-in-the-Loop Gate</span>
                <span className="font-mono text-mono-sm">Approvals Modal</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onSelectSection('dev-console');
                setHelpOpen(false);
              }}
              className="w-full py-1.5 rounded bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border font-label text-label-sm text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary"
            >
              Open Developer Console & API Docs
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
