import { NormalizedMessage } from "./stats-types";

export interface MessageSource {
  getMessagesForUser(userId: number): Promise<NormalizedMessage[]>;
}
