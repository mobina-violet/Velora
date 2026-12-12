
"use client";

import { useState } from "react";

import {
  MousePointer2,
  FileCheck2,
  ChartNoAxesColumn,
  Users,
  Download,
  Activity,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import {
  analyticsData,
  periods,
  type AnalyticsPeriod,
} from "./analytics-data";

import {
  filterAnalytics,
  calculateMetrics,
  formatNumber,
  exportAnalyticsCSV,
} from "./analytics-utils";

import { MetricCard } from "./metric-card";
import { ResponsesChart } from "./responses-chart";

export function AnalyticsDashboard() {
  const [period, setPeriod] =
    useState<AnalyticsPeriod>(14);

  const filteredData = filterAnalytics(
    analyticsData,
    period
  );

  const metrics =
    calculateMetrics(filteredData);

  return (
    <div className="
      rounded-[32px] border border-white/80
      bg-white/50 p-2
      shadow-[0_25px_80px_rgba(69,19,36,0.14)]
    ">
      <div className="
        rounded-[25px] border border-border
        bg-white p-4 sm:p-7
      ">
        {/* Dashboard toolbar */}

        <div className="
          mb-8 flex flex-wrap items-center
          justify-between gap-5
        ">
          <div className="flex items-center gap-3">
            <div className="
              flex size-12 items-center
              justify-center rounded-2xl
              bg-blush text-burgundy
            ">
              <Activity size={23} />
            </div>

            <div>
              <h3 className="
                font-display text-2xl text-wine
              ">
                Analytics overview
              </h3>

              <p className="
                mt-1 text-xs text-muted
              ">
                Explore your form performance.
              </p>
            </div>
          </div>

          <div className="
            flex flex-wrap items-center gap-3
          ">
            <div
              role="group"
              aria-label="Analytics period"
              className="
                flex rounded-full border
                border-border bg-ivory p-1
              "
            >
              {periods.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={period === item}
                  onClick={() => setPeriod(item)}
                  className={cn(
                    `
                      rounded-full px-4 py-2
                      text-xs font-medium
                      transition-colors
                    `,
                    period === item
                      ? "bg-burgundy text-white shadow-sm"
                      : "text-muted hover:text-burgundy"
                  )}
                >
                  {item}D
                </button>
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                exportAnalyticsCSV(filteredData)
              }
            >
              <Download size={15} />
              Export CSV
            </Button>
          </div>
        </div>

        {/* Metrics */}

        <div
          aria-live="polite"
          className="
            grid grid-cols-1 gap-3
            sm:grid-cols-2 xl:grid-cols-4
          "
        >
          <MetricCard
            title="Form starts"
            value={formatNumber(metrics.started)}
            description={`Last ${period} demo days`}
            icon={MousePointer2}
          />

          <MetricCard
            title="Total responses"
            value={formatNumber(metrics.completed)}
            description="Successfully completed forms"
            icon={FileCheck2}
          />

          <MetricCard
            title="Completion rate"
            value={`${metrics.completionRate.toFixed(1)}%`}
            description="From start to submission"
            icon={ChartNoAxesColumn}
            highlighted
          />

          <MetricCard
            title="Abandoned"
            value={formatNumber(metrics.abandoned)}
            description="Forms not completed"
            icon={Users}
          />
        </div>

        {/* Chart */}

        <div className="
          mt-6 grid min-w-0 gap-5
          lg:grid-cols-[minmax(0,1fr)_280px]
        ">
          <ResponsesChart
            data={filteredData}
          />

          {/* Completion summary */}

          <aside className="
            flex flex-col rounded-[24px]
            border border-border bg-ivory p-6
          ">
            <h3 className="
              font-display text-2xl text-wine
            ">
              Form completion
            </h3>

            <p className="
              mt-2 text-xs leading-relaxed
              text-muted
            ">
              Every interaction tells a story.
            </p>

            {/* Circular progress */}

            <div className="
              relative mx-auto my-8
              size-44
            ">
              <svg
                viewBox="0 0 120 120"
                className="size-full -rotate-90"
                aria-hidden="true"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  fill="none"
                  stroke="#F4DCE0"
                  strokeWidth="10"
                />

                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  fill="none"
                  stroke="#80263C"
                  strokeWidth="10"
                  strokeLinecap="round"
                  pathLength="100"
                  strokeDasharray="100"
                  strokeDashoffset={
                    100 - metrics.completionRate
                  }
                  className="
                    transition-all duration-700
                    motion-reduce:transition-none
                  "
                />
              </svg>

              <div className="
                absolute inset-0 flex flex-col
                items-center justify-center
              ">
                <span className="
                  font-display text-3xl text-wine
                ">
                  {metrics.completionRate.toFixed(1)}%
                </span>

                <span className="
                  mt-1 text-xs text-muted
                ">
                  Completed
                </span>
              </div>
            </div>

            <div className="mt-auto space-y-4">
              <div className="
                flex items-center
                justify-between gap-2 text-sm
              ">
                <span className="
                  flex items-center gap-2 text-muted
                ">
                  <span className="
                    size-2.5 rounded-full
                    bg-burgundy
                  "/>

                  Completed
                </span>

                <span className="
                  font-medium text-wine
                ">
                  {formatNumber(metrics.completed)}
                </span>
              </div>

              <div className="
                flex items-center
                justify-between gap-2 text-sm
              ">
                <span className="
                  flex items-center gap-2 text-muted
                ">
                  <span className="
                    size-2.5 rounded-full
                    bg-rose
                  "/>

                  Abandoned
                </span>

                <span className="
                  font-medium text-wine
                ">
                  {formatNumber(metrics.abandoned)}
                </span>
              </div>
            </div>
          </aside>
        </div>

        <p className="
          mt-6 text-center text-xs text-muted
        ">
          Interactive demo · Illustrative data only
        </p>
      </div>
    </div>
  );
}
