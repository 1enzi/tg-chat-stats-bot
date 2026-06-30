import { ChatStats } from "../stats/stats-types";
import { loadStatsFromFile, saveStatsToFile } from "./stats-file-store";

const statsCache = new Map<number, ChatStats>();
let isInitialized = false;

async function ensureInitialized() {
  if (isInitialized) {
    return;
  }

  const savedStats = await loadStatsFromFile();

  for (const [userId, stats] of Object.entries(savedStats)) {
    statsCache.set(Number(userId), stats);
  }

  isInitialized = true;
}

export async function getCachedStats(userId: number) {
  await ensureInitialized();
  return statsCache.get(userId);
}

export async function setCachedStats(userId: number, stats: ChatStats) {
  await ensureInitialized();
  statsCache.set(userId, stats);

  await saveStatsToFile(Object.fromEntries(statsCache.entries()));
}

export async function deleteCachedStats(userId: number) {
  await ensureInitialized();
  statsCache.delete(userId);

  await saveStatsToFile(Object.fromEntries(statsCache.entries()));
}

export async function clearStatsCache() {
  await ensureInitialized();
  statsCache.clear();

  await saveStatsToFile({});
}
