type ConsoleHeroProps = {
  title: string;
  summary: string;
  status: string;
  details: Array<{ label: string; value: string }>;
};

export function ConsoleHero({ title, summary, status, details }: ConsoleHeroProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.18),_transparent_38%),linear-gradient(135deg,#0f172a_0%,#111827_45%,#1e293b_100%)] p-6 text-slate-50 shadow-sm md:p-8">
      <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-200/80">
            OpenClaw Mission Console
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200 md:text-base">
            {summary}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
          <p className="text-xs uppercase tracking-[0.16em] text-slate-300">Current Judgment</p>
          <p className="mt-2 text-lg font-semibold text-white">{status}</p>
        </div>
      </div>
      <div className="mt-6 grid gap-3 md:grid-cols-3 xl:grid-cols-4">
        {details.map((item) => (
          <div key={item.label} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
            <p className="text-xs uppercase tracking-[0.14em] text-slate-300">{item.label}</p>
            <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
