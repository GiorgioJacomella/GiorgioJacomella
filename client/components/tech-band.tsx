// Display only: links to the tools live on the project pages.
type Item = { name: string; logo?: string };

// Every other row runs in the opposite direction.
export function TechBand({ label, rows }: { label: string; rows: Item[][] }) {
  return (
    <section className="border-b border-slate-100 py-10 dark:border-slate-900">
      <p className="mb-6 text-center text-xs font-semibold tracking-widest uppercase">{label}</p>
      <div className="flex flex-col gap-4">
        {rows.map((items, row) => {
          // Short rows repeat so the items stay close together on wide screens.
          const repeats = Math.ceil(20 / items.length);
          return (
            <div key={row} className="flex overflow-hidden mask-x-from-85% motion-reduce:mask-none">
              {/* Two identical groups, each at least as wide as the screen, both moving by one group width: no gap at any size. */}
              {[0, 1].map((group) => (
                <ul
                  key={group}
                  aria-hidden={group > 0 || undefined}
                  className={`flex min-w-full shrink-0 animate-marquee justify-around motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center ${row % 2 ? "[animation-direction:reverse]" : ""} ${group ? "motion-reduce:hidden" : ""}`}
                  // Duration scales with the number of items, so every row moves at about the same speed.
                  style={{ animationDuration: `${items.length * repeats * 5}s` }}
                >
                  {Array.from({ length: repeats }, (_, copy) =>
                    items.map(({ name, logo }) => (
                      <li
                        key={`${copy}-${name}`}
                        aria-hidden={copy > 0 || undefined}
                        className={`flex shrink-0 items-center gap-3 px-6 py-2 font-heading font-semibold whitespace-nowrap text-slate-400 dark:text-slate-500 ${copy ? "motion-reduce:hidden" : ""}`}
                      >
                        {/* Mask paints any logo in the text color, so all stay the same grey in both themes */}
                        {logo && <span className="size-8 bg-current" style={{ mask: `url(/logos/${logo}.svg) center / contain no-repeat` }} />}
                        {name}
                      </li>
                    )),
                  )}
                </ul>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
