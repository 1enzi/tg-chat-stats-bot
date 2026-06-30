import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd(), true);

async function main() {
  const { loginAndPrintSession } = await import(
    "@/src/modules/telegram/telegram-auth"
  );

  await loginAndPrintSession();
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Telegram login failed: ${message}`);
  process.exitCode = 1;
});
