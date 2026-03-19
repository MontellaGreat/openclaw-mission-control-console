export function StarOfficeEmbed({ compact = false }: { compact?: boolean }) {
  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {!compact ? (
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Star Office</h2>
            <p className="text-sm text-slate-500">嵌入式办公室看板，保留独立访问入口。</p>
          </div>
          <a
            className="inline-flex items-center rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            href="/star-office/"
            target="_blank"
            rel="noreferrer"
          >
            新窗口打开
          </a>
        </div>
      ) : null}

      <iframe
        title="Star Office"
        src="/star-office/"
        className={compact ? "h-[calc(100vh-64px)] w-full border-0" : "h-[820px] w-full border-0"}
      />
    </section>
  );
}
