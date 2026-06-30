type StatsResponse =
  | {
      ok: true;
      stats: {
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
    }
  | {
      ok: false;
      error: string;
    };

function formatSeconds(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours} ч ${minutes} мин ${seconds} сек`;
  }

  if (minutes > 0) {
    return `${minutes} мин ${seconds} сек`;
  }

  return `${seconds} сек`;
}

function formatDate(value?: string) {
  if (!value) return "—";

  return new Date(value).toLocaleString("ru-RU", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

async function getStats(userId: number): Promise<StatsResponse> {
  const response = await fetch(
    `http://localhost:3000/api/stats?userId=${userId}`,
    {
      cache: "no-store",
    },
  );

  return response.json();
}

export default async function HomePage() {
  const data = await getStats(2);

  if (!data.ok) {
    return (
      <main className="min-h-screen bg-white px-6 py-10 text-slate-900">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-semibold tracking-tight">
            Telegram Stats Mini App
          </h1>

          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700">
            Ошибка: {data.error}
          </div>
        </div>
      </main>
    );
  }

  const { stats } = data;

  return (
    <main className="min-h-screen bg-white px-6 py-10 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-semibold tracking-tight">
          Telegram Stats Mini App
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Уже почти похоже на что-то опасно настоящее))
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard label="Всего сообщений" value={stats.totalMessages} />
          <StatCard label="Моих сообщений" value={stats.myMessages} />
          <StatCard label="Сообщений собеседника" value={stats.theirMessages} />
          <StatCard label="Голосовых" value={stats.voiceCount} />
          <StatCard
            label="Общая длительность голосовых"
            value={formatSeconds(stats.totalVoiceSeconds)}
          />
          <StatCard label="Chat ID" value={stats.chatId} />
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <InfoCard
            title="Временные точки"
            rows={[
              ["Первое сообщение", formatDate(stats.firstMessageAt)],
              ["Последнее сообщение", formatDate(stats.lastMessageAt)],
              ["Обновлено", formatDate(stats.updatedAt)],
            ]}
          />

          <InfoCard
            title="Техническое"
            rows={[
              ["User ID", String(stats.userId)],
              ["Chat ID", String(stats.chatId)],
              ["Статус", "ok"],
            ]}
          />
        </div>
      </div>
    </main>
  );
}

function StatCard(props: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
      <div className="text-sm text-slate-500">{props.label}</div>
      <div className="mt-2 text-2xl font-semibold">{props.value}</div>
    </div>
  );
}

function InfoCard(props: { title: string; rows: [string, string][] }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold">{props.title}</h2>

      <div className="mt-4 space-y-3">
        {props.rows.map(([label, value]) => (
          <div
            key={label}
            className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3 last:border-b-0 last:pb-0"
          >
            <span className="text-sm text-slate-500">{label}</span>
            <span className="text-right text-sm font-medium text-slate-900">
              {value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
