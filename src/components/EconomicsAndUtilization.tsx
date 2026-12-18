import React, { useMemo, useState } from 'react';
import { DEPARTMENT_UTILIZATION, ECONOMICS_BY_GRANULARITY } from '../data/workforceData';
import { EconomicsGranularity } from '../types/workforce';

interface EconomicsAndUtilizationProps {
  selectedDepartmentFilter: string | null;
  onSelectDepartment: (dept: string | null) => void;
}

const GRANULARITIES: EconomicsGranularity[] = ['Daily', 'Weekly', 'Monthly', 'Quarterly'];

export const EconomicsAndUtilization: React.FC<EconomicsAndUtilizationProps> = ({
  selectedDepartmentFilter,
  onSelectDepartment,
}) => {
  const [granularity, setGranularity] = useState<EconomicsGranularity>('Monthly');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const dataset = ECONOMICS_BY_GRANULARITY[granularity];

  const { maxVal, yTicks, coords } = useMemo(() => {
    const rawMax = Math.max(...dataset.points.map((p) => p.businessValue));
    const roundedMax = Math.ceil(rawMax / 15000) * 15000;
    const ticks = [
      roundedMax,
      Math.round(roundedMax * 0.66),
      Math.round(roundedMax * 0.33),
      Math.round(roundedMax * 0.16),
      0,
    ];

    const leftX = 52;
    const rightX = 700;
    const topY = 20;
    const bottomY = 170;
    const spanX = rightX - leftX;
    const spanY = bottomY - topY;

    const pts = dataset.points.map((p, idx) => {
      const x = leftX + (idx / Math.max(1, dataset.points.length - 1)) * spanX;
      const yBiz = bottomY - (p.businessValue / roundedMax) * spanY;
      const ySav = bottomY - (p.financialSavings / roundedMax) * spanY;
      const yCost = bottomY - (p.operatingCost / roundedMax) * spanY;
      return { ...p, x, yBiz, ySav, yCost };
    });

    return { maxVal: roundedMax, yTicks: ticks, coords: pts };
  }, [dataset]);

  const bizPointsAttr = coords.map((c) => `${c.x},${c.yBiz}`).join(' ');
  const savPointsAttr = coords.map((c) => `${c.x},${c.ySav}`).join(' ');
  const costPointsAttr = coords.map((c) => `${c.x},${c.yCost}`).join(' ');
  const areaPath =
    coords.length > 0
      ? `M${coords[0].x},${coords[0].yBiz} ` +
        coords
          .slice(1)
          .map((c) => `L${c.x},${c.yBiz}`)
          .join(' ') +
        ` L${coords[coords.length - 1].x},170 L${coords[0].x},170 Z`
      : '';

  const formatK = (val: number) => {
    if (val === 0) return '$0';
    return `$${Math.round(val / 1000)}k`;
  };

  const activePoint = hoverIdx !== null ? coords[hoverIdx] : null;

  return (
    <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
      {/* Economics Chart (8 cols) */}
      <article className="xl:col-span-8 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-5 flex flex-col gap-4">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Workforce Performance & Economics
            </h2>
            <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
              Estimated business value vs. validated financial savings and AI operating spend
            </p>
          </div>

          <div className="inline-flex rounded bg-light-background dark:bg-dark-background border border-light-border dark:border-dark-border p-0.5">
            {GRANULARITIES.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => {
                  setGranularity(g);
                  setHoverIdx(null);
                }}
                className={`px-2.5 py-1 rounded-sm font-label text-label-sm whitespace-nowrap transition-colors ${
                  granularity === g
                    ? 'bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-on-surface dark:text-dark-on-surface'
                    : 'text-light-text-secondary dark:text-dark-text-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </header>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-2 font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
              <span className="w-3 h-0.5 bg-light-primary dark:bg-dark-primary" />
              Estimated Business Value (${dataset.totalBusinessValue.toLocaleString()})
            </span>
            <span className="inline-flex items-center gap-2 font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
              <span className="w-3 h-0.5 bg-light-secondary dark:bg-dark-secondary" />
              Validated Financial Savings (${dataset.totalFinancialSavings.toLocaleString()})
            </span>
            <span className="inline-flex items-center gap-2 font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
              <span className="w-3 h-0.5 border-t border-dashed border-light-text-secondary dark:border-dark-text-secondary" />
              AI Operating Cost (${dataset.totalOperatingCost.toLocaleString()})
            </span>
          </div>

          {activePoint && (
            <div className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {activePoint.label}: Value ${activePoint.businessValue.toLocaleString()} · Savings $
              {activePoint.financialSavings.toLocaleString()} · Cost $
              {activePoint.operatingCost.toLocaleString()}
            </div>
          )}
        </div>

        {/* Clean Fintech SVG Chart */}
        <div className="w-full h-52 relative">
          <svg
            viewBox="0 0 720 192"
            className="w-full h-full overflow-visible"
            aria-label="Workforce economics chart"
            onMouseLeave={() => setHoverIdx(null)}
          >
            {/* Horizontal grid lines */}
            <g className="stroke-light-border dark:stroke-dark-border" strokeWidth="1">
              {yTicks.map((val, i) => {
                const y = 170 - (val / maxVal) * 150;
                return <line key={i} x1="44" y1={y} x2="710" y2={y} />;
              })}
            </g>

            {/* Y-axis & X-axis labels */}
            <g className="fill-light-text-secondary dark:fill-dark-text-secondary" fontFamily="Source Code Pro, monospace" fontSize="11">
              {yTicks.map((val, i) => {
                const y = 170 - (val / maxVal) * 150;
                return (
                  <text key={i} x="0" y={y + 4}>
                    {formatK(val)}
                  </text>
                );
              })}
              {coords.map((c) => (
                <text key={c.label} x={c.x - 10} y="188">
                  {c.label}
                </text>
              ))}
            </g>

            {/* Estimated Business Value Area & Line */}
            <path d={areaPath} fill="#5E8BFF" fillOpacity="0.09" />
            <polyline
              points={bizPointsAttr}
              fill="none"
              stroke="#5E8BFF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Validated Financial Savings */}
            <polyline
              points={savPointsAttr}
              fill="none"
              stroke="#35D0BA"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* AI Operating Cost */}
            <polyline
              points={costPointsAttr}
              fill="none"
              stroke="#A0A9B8"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Active Crosshair & Points */}
            {activePoint && (
              <g>
                <line
                  x1={activePoint.x}
                  y1={20}
                  x2={activePoint.x}
                  y2={170}
                  stroke="#5E8BFF"
                  strokeOpacity="0.35"
                  strokeDasharray="3 3"
                />
                <circle cx={activePoint.x} cy={activePoint.yBiz} r="4" fill="#5E8BFF" />
                <circle cx={activePoint.x} cy={activePoint.ySav} r="4" fill="#35D0BA" />
                <circle cx={activePoint.x} cy={activePoint.yCost} r="3.5" fill="#A0A9B8" />
              </g>
            )}

            {/* Invisible hover hit zones */}
            {coords.map((c, idx) => (
              <rect
                key={c.label}
                x={c.x - 36}
                y={10}
                width={72}
                height={170}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoverIdx(idx)}
              />
            ))}
          </svg>
        </div>

        {/* 5 Unit Economics Metrics */}
        <div className="pt-3 border-t border-light-border dark:border-dark-border grid grid-cols-2 sm:grid-cols-5 gap-4">
          <div>
            <div className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
              Cost / Workflow
            </div>
            <div className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {dataset.costPerWorkflow}
            </div>
          </div>
          <div>
            <div className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
              Human Intervention
            </div>
            <div className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {dataset.humanIntervention}
            </div>
          </div>
          <div>
            <div className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
              Task Completion
            </div>
            <div className="font-mono text-mono-md text-success tabular-nums">
              {dataset.taskCompletion}
            </div>
          </div>
          <div>
            <div className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
              Avg. Execution
            </div>
            <div className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {dataset.avgExecution}
            </div>
          </div>
          <div>
            <div className="font-label text-label-sm text-light-text-secondary dark:text-dark-text-secondary">
              Value-to-Cost Ratio
            </div>
            <div className="font-mono text-mono-md text-light-secondary dark:text-dark-secondary tabular-nums">
              {dataset.valueToCostRatio}
            </div>
          </div>
        </div>
      </article>

      {/* Department Utilization (4 cols) */}
      <article className="xl:col-span-4 rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border p-5 flex flex-col justify-between gap-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Department Utilization
            </h2>
            <p className="font-body text-body-sm text-light-text-secondary dark:text-dark-text-secondary">
              Active capacity & workflow share
            </p>
          </div>
          {selectedDepartmentFilter && (
            <button
              type="button"
              onClick={() => onSelectDepartment(null)}
              className="font-mono text-mono-sm text-light-primary dark:text-dark-primary hover:underline"
            >
              Reset
            </button>
          )}
        </div>

        <div className="flex flex-col gap-3">
          {DEPARTMENT_UTILIZATION.map((item) => {
            const normalizedDept =
              item.department === 'Sales Intelligence' ? 'Sales' : item.department;
            const isSelected = selectedDepartmentFilter === normalizedDept;

            return (
              <button
                key={item.department}
                type="button"
                onClick={() => onSelectDepartment(isSelected ? null : normalizedDept)}
                className={`flex flex-col gap-1 text-left rounded p-1 -m-1 transition-colors ${
                  isSelected
                    ? 'bg-light-primary-container/40 dark:bg-dark-primary-container/40'
                    : 'hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated'
                }`}
              >
                <div className="flex justify-between text-label-sm font-label">
                  <span className="text-light-on-surface dark:text-dark-on-surface">
                    {item.department}
                  </span>
                  <span className="font-mono text-light-text-secondary dark:text-dark-text-secondary tabular-nums">
                    {item.utilization}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-light-surface-variant dark:bg-dark-surface-variant overflow-hidden">
                  <div
                    className={`h-full ${item.colorClass}`}
                    style={{ width: `${item.utilization}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </article>
    </section>
  );
};
