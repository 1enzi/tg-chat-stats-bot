import { promises as fs } from "fs";
import path from "path";
import { ChatStats } from "../stats/stats-types";

const dataDirPath = path.join(process.cwd(), "data");
const statsFilePath = path.join(dataDirPath, "stats-cache.json");

export async function loadStatsFromFile(): Promise<Record<number, ChatStats>> {
  try {
    const fileContent = await fs.readFile(statsFilePath, "utf-8");
    return JSON.parse(fileContent) as Record<number, ChatStats>;
  } catch {
    return {};
  }
}

export async function saveStatsToFile(stats: Record<number, ChatStats>) {
  await fs.mkdir(dataDirPath, { recursive: true });
  await fs.writeFile(statsFilePath, JSON.stringify(stats, null, 2), "utf-8");
}
