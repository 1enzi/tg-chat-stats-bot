import { MessageSource } from "./message-source";
import { NormalizedMessage } from "./stats-types";

export class MockMessageSource implements MessageSource {
  async getMessagesForUser(userId: number): Promise<NormalizedMessage[]> {
    return [
      {
        id: 1,
        chatId: 100,
        senderUserId: 1,
        date: 1710000000,
        isOutgoing: true,
        kind: "text",
      },
      {
        id: 2,
        chatId: 100,
        senderUserId: userId,
        date: 1710000600,
        isOutgoing: false,
        kind: "voice",
        voiceDurationSeconds: 18,
      },
      {
        id: 3,
        chatId: 100,
        senderUserId: 1,
        date: 1710001200,
        isOutgoing: true,
        kind: "voice",
        voiceDurationSeconds: 45,
      },
      {
        id: 4,
        chatId: 100,
        senderUserId: userId,
        date: 1710001800,
        isOutgoing: false,
        kind: "text",
      },
    ];
  }
}
