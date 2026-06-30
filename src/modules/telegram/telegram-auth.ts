import { stdin, stdout } from "node:process";
import { createInterface } from "node:readline/promises";
import { TelegramClient } from "telegram";
import { StringSession } from "telegram/sessions";
import { getTelegramLoginEnv } from "./telegram-env";

export async function loginAndPrintSession() {
  const env = getTelegramLoginEnv();
  const terminal = createInterface({ input: stdin, output: stdout });
  const client = new TelegramClient(
    new StringSession(env.session),
    env.apiId,
    env.apiHash,
    {
      connectionRetries: 5,
    },
  );

  try {
    await client.start({
      phoneNumber: async () => env.phone,
      password: async () => terminal.question("2FA password: "),
      phoneCode: async () => terminal.question("Code from Telegram: "),
      onError: (error) => console.error("Telegram login error:", error),
    });

    const me = await client.getMe();

    console.log(
      `Authorized as ${me.firstName ?? "Telegram user"} (id: ${me.id.toString()})`,
    );
    console.log("\nCopy this value to TELEGRAM_SESSION in .env.local:\n");
    console.log(client.session.save());
  } finally {
    terminal.close();
    await client.disconnect();
  }
}
