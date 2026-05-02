function LoadingCard() {
  return (
    <div className="rounded-[1.5rem] border border-line bg-white/75 p-5">
      <div className="h-3 w-20 rounded-full bg-[#ead7de]" />
      <div className="mt-4 h-8 w-32 rounded-full bg-[#f3e6db]" />
      <div className="mt-4 space-y-3">
        <div className="h-3 w-full rounded-full bg-[#f2e7de]" />
        <div className="h-3 w-[82%] rounded-full bg-[#f2e7de]" />
        <div className="h-3 w-[64%] rounded-full bg-[#f2e7de]" />
      </div>
    </div>
  );
}

export default function Loading() {
  return (
    <main className="page-shell flex-1 py-8 sm:py-10">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <section className="grid animate-pulse gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <div className="space-y-8 rounded-[2rem] border border-line bg-surface p-6 shadow-[var(--shadow)] sm:p-8">
            <div className="space-y-4">
              <div className="h-8 w-32 rounded-full bg-[#ead7de]" />
              <div className="h-14 w-full max-w-2xl rounded-[1.25rem] bg-[#f4e7de]" />
              <div className="h-4 w-full max-w-xl rounded-full bg-[#efe3d9]" />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <LoadingCard />
              <LoadingCard />
              <LoadingCard />
            </div>

            <div className="rounded-[1.75rem] border border-line bg-[#20161a] p-6">
              <div className="h-3 w-28 rounded-full bg-white/20" />
              <div className="mt-5 space-y-3">
                <div className="h-3 w-full rounded-full bg-white/10" />
                <div className="h-3 w-[88%] rounded-full bg-white/10" />
                <div className="h-3 w-[73%] rounded-full bg-white/10" />
              </div>
            </div>
          </div>

          <div className="space-y-5 rounded-[2rem] border border-line bg-white/88 p-6 shadow-[var(--shadow)] sm:p-8">
            <div className="space-y-4">
              <div className="h-7 w-32 rounded-full bg-[#ead7de]" />
              <div className="h-14 w-full max-w-md rounded-[1.25rem] bg-[#f4e7de]" />
              <div className="h-4 w-full rounded-full bg-[#efe3d9]" />
            </div>

            {[0, 1].map((block) => (
              <div
                key={block}
                className="rounded-[1.6rem] border border-line bg-white/85 p-5 shadow-sm"
              >
                <div className="h-3 w-20 rounded-full bg-[#ead7de]" />
                <div className="mt-4 grid gap-4">
                  <div className="h-12 w-full rounded-[1rem] bg-[#f3e7dd]" />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="h-12 rounded-[1rem] bg-[#f3e7dd]" />
                    <div className="h-12 rounded-[1rem] bg-[#f3e7dd]" />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-4">
                    <div className="h-12 rounded-[1rem] bg-[#f3e7dd] sm:col-span-2" />
                    <div className="h-12 rounded-[1rem] bg-[#f3e7dd]" />
                    <div className="h-12 rounded-[1rem] bg-[#f3e7dd]" />
                  </div>
                </div>
              </div>
            ))}

            <div className="h-12 w-48 rounded-full bg-[#8d5b6a]" />
          </div>
        </section>
      </div>
    </main>
  );
}
