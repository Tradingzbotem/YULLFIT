type SummaryTile = {
  label: string;
  value: number;
};

export default function AdminTodaySummary({
  bookedCount,
  availableCount,
  newMessageCount,
  unreadActivityCount,
}: {
  bookedCount: number;
  availableCount: number;
  newMessageCount?: number;
  unreadActivityCount?: number;
}) {
  const tiles: SummaryTile[] = [
    { label: 'Treningi', value: bookedCount },
    { label: 'Wolne terminy', value: availableCount },
  ];
  if (typeof unreadActivityCount === 'number') {
    tiles.push({ label: 'Nowe zgłoszenia', value: unreadActivityCount });
  } else if (typeof newMessageCount === 'number') {
    tiles.push({ label: 'Nowe wiadomości', value: newMessageCount });
  }

  return (
    <section
      className={`grid gap-2 ${tiles.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}
      aria-label="Podsumowanie dnia"
    >
      {tiles.map((tile) => (
        <div
          key={tile.label}
          className="landing-help-card-sm min-w-0 rounded-[18px] border px-2 py-3 text-center"
        >
          <p className="text-[0.625rem] font-semibold uppercase tracking-[0.08em] text-white/65">
            {tile.label}
          </p>
          <p className="mt-1 text-[1.55rem] font-semibold leading-none text-white">{tile.value}</p>
        </div>
      ))}
    </section>
  );
}
