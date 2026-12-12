
export type AnalyticsPeriod = 7 | 14 | 30;

export type AnalyticsRecord = {
  day: number;
  date: string;
  started: number;
  completed: number;
};

export const periods = [7, 14, 30] as const;

export const analyticsData: AnalyticsRecord[] =
  Array.from({ length: 30 }, (_, index) => {
    const started =
      65 + index * 3 + ((index * 17) % 43);

    const completionRate =
      0.65 + ((index * 7) % 20) / 100;
//ساختار هر رکورد
    return {
      day: index + 1,
      date: `Jun ${index + 1}`,
      started,
      completed: Math.round(
        started * completionRate
      ),
    };
  });
