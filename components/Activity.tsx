"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";
import activity from "@/lib/activity.json";

/** Two figures of 28 December 2026 that the script does not update. TOKENS is Gargeya's own, for all his tools.
 *  COST is that many tokens at Anthropic's list prices, cached reads included, in the mix of models that the
 *  logs of Claude Code show: 92 billion tokens there come to $36,000, so 120 billion to about $47,000. */
const TOKENS = "120+ billion";
const COST = "About $45,000";

const DAY = 86_400_000;
const weeks = activity.weeks.map((week) => {
  const start = new Date(week.from + "T00:00:00Z");
  return { count: week.pullRequests, start, end: new Date(start.getTime() + 6 * DAY) };
});
const FIRST = weeks[0].start;
const LAST = weeks[weeks.length - 1].end;
const total = weeks.reduce((sum, week) => sum + week.count, 0);
const most = Math.max(...weeks.map((week) => week.count));
/** scripts/activity.py adds a week every Monday. If it stops, the graph goes: an old number is worse than none. */
const STALE = LAST.getTime() + 29 * DAY;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const day = (date: Date) => `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]}`;
const whole = (value: number) => value.toString().replace(/\B(?=(\d{3})+$)/g, ",");

export default function Activity() {
  const section = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (section.current) section.current.hidden = Date.now() > STALE;
  }, []);

  return (
    <section ref={section} className="activity" aria-labelledby="activity-heading">
      <h2 id="activity-heading">The last three months</h2>
      <div className="activity-grid">
        <div className="totals">
          <p><strong>{whole(total)}</strong> pull requests merged</p>
          <p><strong>{TOKENS}</strong> tokens used</p>
          <p><strong>{COST}</strong> at API list prices</p>
        </div>
        <div>
          <p className="chart-name">Pull requests merged each week <span>about {Math.round(total / weeks.length)} on average</span></p>
          <div className="bars-by-week" aria-hidden="true">
            {weeks.map((week, index) => (
              <span key={week.start.getTime()} style={{ "--tall": `${(week.count / most) * 100}%` } as CSSProperties} data-side={["left", "middle", "right"][Math.floor((index / weeks.length) * 3)]}>
                <i />
                {week.count === most && <small>{week.count}</small>}
                <em><b>{week.count} pull requests</b>{day(week.start)} to {day(week.end)}</em>
              </span>
            ))}
          </div>
          <p className="ends" aria-hidden="true">
            <span>{day(FIRST)}</span><span>{day(LAST)} {LAST.getUTCFullYear()}</span>
          </p>
          <div className="sr-only">
            <table>
              <caption>Pull requests merged each week</caption>
              <thead><tr><th scope="col">Week</th><th scope="col">Merged</th></tr></thead>
              <tbody>
                {weeks.map((week) => (
                  <tr key={week.start.getTime()}><th scope="row">{day(week.start)} to {day(week.end)}</th><td>{week.count}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="note">In my company and personal projects. I direct AI coding agents, and they write most of the code. Tokens and cost were last updated in December 2026; the cost is an estimate, not what I paid.</p>
        </div>
      </div>
    </section>
  );
}
