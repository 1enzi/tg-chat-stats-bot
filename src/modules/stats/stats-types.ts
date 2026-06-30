export type NormalizedMessageKind =
  | "text"
  | "voice"
  | "photo"
  | "video"
  | "other";

export type NormalizedMessage = {
  id: number;
  chatId: number;
  senderUserId?: number;
  date: number;
  isOutgoing: boolean;
  kind: NormalizedMessageKind;
  voiceDurationSeconds?: number;
};

export type ChatStats = {
  userId: number;
  chatId: number;
  totalMessages: number;
  myMessages: number;
  theirMessages: number;
  voiceCount: number;
  totalVoiceSeconds: number;
  firstMessageAt?: string;
  lastMessageAt?: string;
  updatedAt: string;
};
