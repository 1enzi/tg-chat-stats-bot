import {
  deleteCachedStats,
  getCachedStats,
  setCachedStats,
} from "../cache/stats-cache";
import { calculateStats } from "./stats-engine";
import { MockMessageSource } from "./mock-message-source";
import { ChatStats } from "./stats-types";

const messageSource = new MockMessageSource();

async function buildStatsForUser(userId: number): Promise<ChatStats> {
  const messages = await messageSource.getMessagesForUser(userId);
  const chatId = messages[0]?.chatId ?? 0;

  return calculateStats(userId, chatId, messages);
}

export async function getStatsForUser(userId: number): Promise<ChatStats> {
  const cached = await getCachedStats(userId);

  if (cached) {
    return cached;
  }

  const stats = await buildStatsForUser(userId);
  await setCachedStats(userId, stats);

  return stats;
}

export async function refreshStatsForUser(userId: number): Promise<ChatStats> {
  await deleteCachedStats(userId);

  const stats = await buildStatsForUser(userId);
  await setCachedStats(userId, stats);

  return stats;
}
