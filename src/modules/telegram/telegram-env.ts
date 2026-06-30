function requireEnv(name: string): string {
  const value = process.env[name];

  if (!value?.trim()) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value.trim();
}

export function getTelegramEnv() {
  const apiId = Number(requireEnv("TELEGRAM_API_ID"));

  if (!Number.isSafeInteger(apiId) || apiId <= 0) {
    throw new Error("TELEGRAM_API_ID must be a positive integer");
  }

  return {
    apiId,
    apiHash: requireEnv("TELEGRAM_API_HASH"),
    session: process.env.TELEGRAM_SESSION?.trim() ?? "",
  };
}

export function getTelegramLoginEnv() {
  return {
    ...getTelegramEnv(),
    phone: requireEnv("TELEGRAM_PHONE"),
  };
}
