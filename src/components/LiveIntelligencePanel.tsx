import React, { useMemo, useState } from 'react';
import { FeedCategory, IntelligenceEvent } from '../types/workforce';

interface LiveIntelligencePanelProps {
  events: IntelligenceEvent[];
  onInspectEvent: (event: IntelligenceEvent) => void;
}

type FeedFilter = 'all' | FeedCategory;

export const LiveIntelligencePanel: React.FC<LiveIntelligencePanelProps> = ({
  events,
  onInspectEvent,
}) => {
  const [filter, setFilter] = useState<FeedFilter>('all');

  const filteredEvents = useMemo(() => {
    if (filter === 'all') return events;
    return events.filter((evt) => evt.category === filter);
  }, [events, filter]);

  const getBadgeClasses = (tone: IntelligenceEvent['badgeTone']) => {
    switch (tone) {
      case 'error':
        return 'bg-error-container text-on-error-container';
      case 'warning':
        return 'bg-warning-container text-on-warning-container';
      case 'success':
        return 'bg-success-container text-on-success-container';
      case 'primary':
      default:
        return 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container';
    }
  };

  const tabs: { id: FeedFilter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'executions', label: 'Executions' },
    { id: 'approvals', label: 'Approvals' },
    { id: 'errors', label: 'Errors' },
    { id: 'security', label: 'Security' },
  ];

  return (
    <div className="xl:col-span-4 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex flex-col">
      <div className="px-4 py-3 border-b border-light-border dark:border-dark-border flex items-center justify-between gap-2">
        <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
          Live Intelligence
        </h2>
        <span className="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary tabular-nums">
          Stream · {filteredEvents.length} events
        </span>
      </div>

      {/* Filter Tabs */}
      <div className="px-3 py-2 border-b border-light-border dark:border-dark-border flex items-center gap-1 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`px-2 py-1 rounded font-label text-label-sm whitespace-nowrap transition-colors ${
              filter === tab.id
                ? 'bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-on-surface dark:text-dark-on-surface'
                : 'text-light-text-secondary dark:text-dark-text-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Timeline Feed */}
      <div className="divide-y divide-light-border dark:divide-dark-border overflow-y-auto flex-1 max-h-[500px]">
        {filteredEvents.length === 0 ? (
          <div className="p-8 text-center font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
            No intelligence events match the selected filter.
          </div>
        ) : (
          filteredEvents.map((evt) => (
            <div
              key={evt.id}
              className="p-3.5 hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  {evt.agentName}
                </span>
                <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary tabular-nums">
                  {evt.timestamp}
                </span>
              </div>
              <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
                {evt.description}
              </p>
              <div className="mt-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-1.5 py-0.5 rounded font-label text-label-sm ${getBadgeClasses(
                      evt.badgeTone
                    )}`}
                  >
                    {evt.badgeLabel}
                  </span>
                  <span className="font-mono text-mono-sm text-light-text-secondary dark:text-dark-text-secondary">
                    {evt.workflowId} · {evt.department}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onInspectEvent(evt)}
                  className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
                >
                  {evt.actionLabel}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
