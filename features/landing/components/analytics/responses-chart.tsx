
"use client";

import { useId } from "react";
import { useReducedMotion } from "motion/react";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type {
  AnalyticsRecord,
} from "./analytics-data";

type ResponsesChartProps = {
  data: AnalyticsRecord[];
};

export function ResponsesChart({
  data,
}: ResponsesChartProps) {
  const gradientId = useId();
  const reduceMotion = useReducedMotion();

  return (
    <div className="
      min-w-0 rounded-[24px]
      border border-border bg-white
      p-4 sm:p-6
    ">
      <div className="
        mb-7 flex flex-wrap items-center
        justify-between gap-4
      ">
        <div>
          <h3 className="
            font-display text-2xl text-wine
          ">
            Response activity
          </h3>

          <p className="
            mt-1 text-xs text-muted
          ">
            Understand how your audience interacts.
          </p>
        </div>

        <div className="
          flex flex-wrap gap-4 text-xs text-muted
        ">
          <span className="flex items-center gap-2">
            <span className="
              size-2.5 rounded-full bg-burgundy
            "/>

            Responses
          </span>

          <span className="flex items-center gap-2">
            <span className="
              size-2.5 rounded-full bg-rose
            "/>

            Form starts
          </span>
        </div>
      </div>

      <div className="
        h-[280px] min-w-0 w-full
        sm:h-[340px]
      ">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <AreaChart
            data={data}
            accessibilityLayer
            margin={{
              top: 10,
              right: 10,
              bottom: 5,
              left: 0,
            }}
          >
            <defs>
              <linearGradient
                id={gradientId}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#80263C"
                  stopOpacity={0.35}
                />

                <stop
                  offset="100%"
                  stopColor="#80263C"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              stroke="#E8D5D9"
              strokeDasharray="4 4"
            />

            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#79666B",
                fontSize: 11,
              }}
              tickMargin={12}
              minTickGap={20}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
              width={35}
              tick={{
                fill: "#79666B",
                fontSize: 11,
              }}
            />

            <Tooltip
              cursor={{
                stroke: "#D79BAA",
                strokeDasharray: "4 4",
              }}
              content={({
                active,
                payload,
                label,
              }) => {
                if (!active || !payload?.length) {
                  return null;
                }

                return (
                  <div className="
                    min-w-36 rounded-2xl
                    border border-border bg-white
                    p-4 text-wine shadow-xl
                  ">
                    <p className="
                      mb-3 text-sm font-semibold
                    ">
                      {label}
                    </p>

                    {payload.map((entry) => (
                      <div
                        key={String(entry.dataKey)}
                        className="
                          mt-2 flex items-center
                          justify-between gap-5 text-xs
                        "
                      >
                        <span className="
                          flex items-center gap-2
                        ">
                          <span
                            className="size-2 rounded-full"
                            style={{
                              backgroundColor:
                                entry.color,
                            }}
                          />

                          {entry.name}
                        </span>

                        <span className="font-semibold">
                          {String(entry.value ?? 0)}
                        </span>
                      </div>
                    ))}
                  </div>
                );
              }}
            />

            <Area
              type="monotone"
              dataKey="started"
              name="Form starts"
              stroke="#D79BAA"
              strokeWidth={2}
              strokeDasharray="5 4"
              fill="none"
              isAnimationActive={
                reduceMotion === false
              }
            />

            <Area
              type="monotone"
              dataKey="completed"
              name="Responses"
              stroke="#80263C"
              strokeWidth={3}
              fill={`url(#${gradientId})`}
              activeDot={{
                r: 5,
                fill: "#80263C",
                stroke: "#FFFFFF",
                strokeWidth: 2,
              }}
              isAnimationActive={
                reduceMotion === false
              }
              animationDuration={700}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
