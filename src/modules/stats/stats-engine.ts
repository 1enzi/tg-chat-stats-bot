import { ChatStats, NormalizedMessage } from "./stats-types";

export function calculateStats(
  userId: number,
  chatId: number,
  messages: NormalizedMessage[],
): ChatStats {
  const sortedMessages = [...messages].sort((a, b) => a.date - b.date);

  let myMessages = 0;
  let theirMessages = 0;
  let voiceCount = 0;
  let totalVoiceSeconds = 0;

  for (const message of sortedMessages) {
    if (message.isOutgoing) {
      myMessages++;
    } else {
      theirMessages++;
    }

    if (message.kind === "voice") {
      voiceCount++;
      totalVoiceSeconds += message.voiceDurationSeconds ?? 0;
    }
  }

  return {
    userId,
    chatId,
    totalMessages: sortedMessages.length,
    myMessages,
    theirMessages,
    voiceCount,
    totalVoiceSeconds,
    firstMessageAt: sortedMessages[0]
      ? new Date(sortedMessages[0].date * 1000).toISOString()
      : undefined,
    lastMessageAt: sortedMessages[sortedMessages.length - 1]
      ? new Date(
          sortedMessages[sortedMessages.length - 1].date * 1000,
        ).toISOString()
      : undefined,
    updatedAt: new Date().toISOString(),
  };
}
