"use client";

import { motion } from "motion/react";

export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

const LEVEL_CLASSES: Record<number, string> = {
  0: "bg-[#ebedf0] dark:bg-[#1b1f23]",
  1: "bg-[#9be9a8] dark:bg-[#0e4429]",
  2: "bg-[#40c463] dark:bg-[#006d32]",
  3: "bg-[#30a14e] dark:bg-[#26a641]",
  4: "bg-[#216e39] dark:bg-[#39d353]",
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function groupIntoWeeks(days: ContributionDay[]): (ContributionDay | null)[][] {
  if (days.length === 0) return [];

  const weeks: (ContributionDay | null)[][] = [];
  const firstDayOfWeek = new Date(`${days[0].date}T00:00:00`).getDay();
  let currentWeek: (ContributionDay | null)[] = Array(firstDayOfWeek).fill(null);

  for (const day of days) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push(null);
    weeks.push(currentWeek);
  }

  return weeks;
}

const GitHubContributionsClient = ({
  contributions,
  total,
}: {
  contributions: ContributionDay[];
  total: number;
}) => {
  const weeks = groupIntoWeeks(contributions);

  const monthLabels: { index: number; label: string }[] = [];
  let lastMonth = -1;

  weeks.forEach((week, index) => {
    const firstValid = week.find((d) => d !== null);
    if (!firstValid) return;
    const month = new Date(`${firstValid.date}T00:00:00`).getMonth();
    if (month !== lastMonth) {
      if (monthLabels.length === 0 || index - monthLabels[monthLabels.length - 1].index >= 3) {
        monthLabels.push({ index, label: MONTHS[month] });
      }
      lastMonth = month;
    }
  });

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        GitHub Contributions
      </h2>
      <p className="mt-1 text-sm text-muted sm:text-[15px]">
        My contributions to GitHub repositories in the past 12 months
      </p>

      <div className="mt-6 overflow-x-auto rounded-xl border border-border p-4">
        <div className="inline-block min-w-full">
          <div className="relative mb-2 h-4 text-xs text-muted">
            {monthLabels.map((m) => (
              <span
                key={`${m.label}-${m.index}`}
                style={{ left: `${m.index * 15}px` }}
                className="absolute top-0"
              >
                {m.label}
              </span>
            ))}
          </div>

          <div className="flex gap-[3px]">
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[3px]">
                {week.map((day, dIdx) =>
                  day ? (
                    <div
                      key={day.date}
                      title={`${day.count} contributions on ${day.date}`}
                      className={`h-3 w-3 rounded-[3px] ${LEVEL_CLASSES[day.level]}`}
                    />
                  ) : (
                    <div key={`empty-${wIdx}-${dIdx}`} className="h-3 w-3" />
                  )
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted sm:text-sm">
        <span>{total} activities in past 12 months</span>

        <div className="flex items-center gap-1.5">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((lvl) => (
            <span
              key={lvl}
              className={`inline-block h-3 w-3 rounded-[3px] ${LEVEL_CLASSES[lvl]}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </motion.section>
  );
};

export default GitHubContributionsClient;
