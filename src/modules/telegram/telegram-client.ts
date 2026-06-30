import { TelegramClient } from "telegram";
import { StringSession } from "telegram/sessions";
import { getTelegramEnv } from "./telegram-env";

let clientPromise: Promise<TelegramClient> | null = null;

export async function getTelegramClient() {
  if (!clientPromise) {
    clientPromise = createTelegramClient().catch((error) => {
      clientPromise = null;
      throw error;
    });
  }

  return clientPromise;
}

async function createTelegramClient() {
  const env = getTelegramEnv();
  const session = new StringSession(env.session);

  const client = new TelegramClient(session, env.apiId, env.apiHash, {
    connectionRetries: 5,
  });

  await client.connect();

  if (!(await client.isUserAuthorized())) {
    await client.disconnect();
    throw new Error(
      "Telegram session is not authorized. Run: npm run telegram:login",
    );
  }

  return client;
}
