
import type {
  AnalyticsPeriod,
  AnalyticsRecord,
} from "./analytics-data";

export function filterAnalytics(
  data: AnalyticsRecord[],
  period: AnalyticsPeriod
) {
  return data.slice(-period);
}

export function calculateMetrics(
  data: AnalyticsRecord[]
) {
  const totals = data.reduce(
    (accumulator, record) => ({
      started:
        accumulator.started + record.started,

      completed:
        accumulator.completed + record.completed,
    }),
    {
      started: 0,
      completed: 0,
    }
  );

  const abandoned =
    totals.started - totals.completed;

  const completionRate =
    totals.started === 0
      ? 0
      : (totals.completed / totals.started) * 100;

  return {
    ...totals,
    abandoned,
    completionRate,
  };
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

export function exportAnalyticsCSV(
  data: AnalyticsRecord[]
) {
  const rows = [
    ["Date", "Started", "Completed", "Abandoned"],

    ...data.map((record) => [
      record.date,
      record.started,
      record.completed,
      record.started - record.completed,
    ]),
  ];

  const csv = rows
    .map((row) => row.join(","))
    .join("\r\n");

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "velora-analytics.csv";

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}
