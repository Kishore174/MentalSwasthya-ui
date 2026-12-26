import React, { useRef } from "react";
import { FiCalendar } from "react-icons/fi";

const DAY_MS = 86400000;
const toMs = (day) => Date.parse(`${day}T00:00:00Z`);
const countDays = (from, to) => (!from || !to || to < from ? 0 : Math.round((toMs(to) - toMs(from)) / DAY_MS) + 1);
const daysInYear = (from, to, year) =>
  countDays(from > `${year}-01-01` ? from : `${year}-01-01`, to < `${year}-12-31` ? to : `${year}-12-31`);

const formatDay = (day) =>
  day
    ? new Date(toMs(day)).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
    : "Select date";

// Days marked and days left for the chosen dates. `info` comes from the server (allowance and days already used).
const getVacationUsage = (vacation, info) => {
  const { from, to } = vacation;
  const marked = countDays(from, to);
  const limit = info.daysPerYear;
  if (limit === null || limit === undefined) return { marked, limit: null, left: null, over: 0 };
  const usedIn = (y) => (info.usedDays?.[y] || 0) + (marked ? daysInYear(from, to, y) : 0);
  const startYear = Number((from || info.today).slice(0, 4));
  const endYear = marked ? Number(to.slice(0, 4)) : startYear;
  // Show the year that is over the allowance, if any; otherwise the year the vacation starts in
  const year = usedIn(startYear) <= limit && usedIn(endYear) > limit ? endYear : startYear;
  return { marked, limit, year, left: Math.max(0, limit - usedIn(year)), over: Math.max(0, usedIn(year) - limit) };
};

// Message to show instead of saving, or "" when the dates are fine
export const getVacationError = (vacation, info) => {
  if (!vacation.enabled) return "";
  if (!vacation.from || !vacation.to) return "Choose the start and end dates of your vacation.";
  if (vacation.to < vacation.from) return "The vacation end date must be on or after the start date.";
  const { over, limit, year } = getVacationUsage(vacation, info);
  if (over > 0) return `That is ${over} day${over > 1 ? "s" : ""} more than your ${limit} vacation days for ${year}.`;
  return "";
};

// Shows the date like "24 Dec 2026"; the browser's own date picker sits on top, invisible, and opens on tap
const DateField = ({ id, label, value, min, disabled, onChange }) => {
  const ref = useRef(null);
  const openPicker = () => {
    try { ref.current?.showPicker?.(); } catch (e) { /* the browser opens it by itself */ }
  };
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-sm text-[#29401f] mb-2">{label}</label>
      <div
        className={`relative flex items-center justify-between gap-1 rounded-2xl border px-2.5 sm:px-4 min-h-[48px] focus-within:ring-2 focus-within:ring-[#7d9667] ${
          disabled ? "border-gray-200 bg-gray-50 opacity-60" : "border-[#7d9667] bg-white"
        }`}
      >
        <span aria-hidden="true" className="text-[13px] sm:text-base text-[#1a2416] whitespace-nowrap">{formatDay(value)}</span>
        <FiCalendar className="w-[15px] h-[15px] sm:w-[18px] sm:h-[18px] text-[#29401f] shrink-0" aria-hidden="true" />
        <input
          ref={ref}
          id={id}
          type="date"
          value={value || ""}
          min={min}
          disabled={disabled}
          onClick={openPicker}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
        />
      </div>
    </div>
  );
};

const VacationCard = ({ vacation, info, onChange }) => {
  const { enabled, from, to } = vacation;
  const usage = getVacationUsage(enabled ? vacation : {}, info);
  // Once a vacation has begun its first day is fixed; only the end can move
  const startLocked = info.started && info.from < info.today;

  const toggle = () => {
    if (enabled) onChange({ ...vacation, enabled: false });
    else onChange({ enabled: true, from: from || info.today, to: to || from || info.today });
  };
  const changeFrom = (day) => onChange({ ...vacation, from: day, to: day && to < day ? day : to });

  return (
    <div className="rounded-3xl border border-[#d8e5d2] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <h3 id="vacation-title" className="text-lg font-bold text-[#0a331c]">Vacation mode</h3>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          aria-labelledby="vacation-title"
          onClick={toggle}
          className={`relative h-8 w-14 shrink-0 rounded-full transition-colors cursor-pointer ${enabled ? "bg-[#0a331c]" : "bg-gray-300"}`}
        >
          <span className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${enabled ? "left-7" : "left-1"}`} />
        </button>
      </div>

      {enabled && (
        <>
          {/* Side by side as designed; stacked on very narrow phones, where two dates do not fit */}
          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-3 sm:gap-4 mt-3">
            <DateField id="vacation-from" label="From" value={from} min={info.today} disabled={startLocked} onChange={changeFrom} />
            <DateField
              id="vacation-to"
              label="To"
              value={to}
              min={from > info.today ? from : info.today}
              onChange={(day) => onChange({ ...vacation, to: day })}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 mt-3" aria-live="polite">
            <span className="rounded-lg bg-[#e6f0df] px-3 py-1.5 text-xs font-semibold text-[#0a331c]">
              {usage.marked} day{usage.marked === 1 ? "" : "s"} marked
            </span>
            {usage.limit !== null && (
              <span className={`text-xs ${usage.over ? "font-semibold text-red-600" : "text-[#66785c]"}`}>
                {usage.over
                  ? `${usage.over} day${usage.over > 1 ? "s" : ""} over your ${usage.limit} for ${usage.year}`
                  : `${usage.left} of ${usage.limit} days available`}
              </span>
            )}
          </div>
        </>
      )}

      <p className="text-xs text-[#66785c] mt-3">
        {enabled
          ? "Your streak is safe on these days, and we won't send you any reminders."
          : info.enabled
          ? "Vacation mode will turn off when you save."
          : "Going away? Mark the days to pause reminders and keep your streak safe."}
      </p>
    </div>
  );
};

export default VacationCard;
