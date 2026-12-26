// Today's real progress for the "session complete" page (intention, breathing, meditation, affirmation).

const readList = (key) => {
  try {
    const v = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(v) ? v : [];
  } catch (e) {
    return [];
  }
};

const isToday = (value) => {
  if (!value) return false;
  const d = new Date(value);
  return !Number.isNaN(d.getTime()) && d.toDateString() === new Date().toDateString();
};

// When an intention was written. Older entries only kept a display date that can't be read back; their id is the time.
export const getIntentionTime = (item) => {
  const time = new Date(item?.timestamp || item?.date).getTime();
  return Number.isNaN(time) ? item?.id : time;
};

const DEFAULT_TRACK_SECONDS = 180; // older history entries have no length
export const getPlaySeconds = (play) => play.duration || DEFAULT_TRACK_SECONDS;

const SILENT = "Silent Meditation";

// Splits what was practised into breathing sessions and played/meditated ones. Silent meditation is saved on the
// server with the breathing sessions and also on this device, so it is moved to meditation and counted once.
export const splitPractice = (completedSessions) => {
  const timeOf = (s) => new Date(s.completedAt || s.createdAt).getTime();
  const silentSaved = completedSessions.filter((s) => s.technique === SILENT);
  const silent = silentSaved.map((s) => ({
    type: "meditation",
    silent: true,
    duration: s.completedSeconds || s.durationSeconds || 0,
    timestamp: timeOf(s),
  }));
  const local = readList("mentalswasthya_play_history").filter(
    (p) => !p.silent || !silent.some((s) => Math.abs(s.timestamp - p.timestamp) < 120000)
  );
  return { breathing: completedSessions.filter((s) => s.technique !== SILENT), plays: [...local, ...silent] };
};

const BREATH_KEY = "ms_daily_breathing";

// Call when a breathing session finishes so the last page can show today's total.
export const recordBreathingToday = (seconds) => {
  try {
    const today = new Date().toDateString();
    const saved = JSON.parse(localStorage.getItem(BREATH_KEY) || "{}");
    const base = saved.date === today ? saved.seconds || 0 : 0;
    localStorage.setItem(BREATH_KEY, JSON.stringify({ date: today, seconds: base + Math.max(0, seconds) }));
  } catch (e) { /* storage unavailable */ }
};

const minutesLabel = (seconds) => (seconds > 0 ? `${Math.max(1, Math.round(seconds / 60))} min` : "Not yet");
const countLabel = (n) => (n > 0 ? `${n} done` : "Not yet");

export const getTodayProgress = () => {
  const intentions = readList("mentalSwasthya:intentions").filter((i) => isToday(getIntentionTime(i))).length;
  const plays = readList("mentalswasthya_play_history").filter((p) => isToday(p.timestamp));
  const medSeconds = plays
    .filter((p) => !p.silent && (p.playlistType === "/meditation" || p.type === "meditation")) // silent sessions are added below
    .reduce((sum, p) => sum + getPlaySeconds(p), 0);
  const affirmations = plays.filter((p) => p.playlistType === "/affirmation" || p.type === "affirmation").length;

  let breathingSeconds = 0;
  try {
    const saved = JSON.parse(localStorage.getItem(BREATH_KEY) || "{}");
    if (saved.date === new Date().toDateString()) breathingSeconds = saved.seconds || 0;
  } catch (e) { /* ignore */ }

  let silentSeconds = 0;
  try {
    const saved = JSON.parse(localStorage.getItem("ms_daily_silent") || "{}");
    if (saved.date === new Date().toDateString()) silentSeconds = saved.seconds || 0;
  } catch (e) { /* ignore */ }

  return {
    intention: countLabel(intentions),
    breathing: minutesLabel(breathingSeconds),
    meditation1: minutesLabel(medSeconds + silentSeconds), // guided + silent meditation
    meditation2: minutesLabel(silentSeconds),
    affirmation: countLabel(affirmations),
  };
};
