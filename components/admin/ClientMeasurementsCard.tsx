import React from 'react';

type RecordLike = {
  id: string;
  date: string;
  payload: {
    weightKg?: number | null;
    waistCm?: number | null;
    hipsCm?: number | null;
    chestCm?: number | null; // NEW
  };
};

export default function ClientMeasurementsCard({ records }: { records: RecordLike[] }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold">Pomiary</h2>
      </div>

      {records.length === 0 ? (
        <p className="text-sm text-white/60">Brak pomiarów</p>
      ) : (
        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead className="text-white/60">
              <tr>
                <th className="py-2 pr-4 text-left">Data</th>
                <th className="py-2 pr-4 text-left">Waga</th>
                <th className="py-2 pr-4 text-left">Pas</th>
                <th className="py-2 pr-4 text-left">Biodra</th>
                <th className="py-2 pr-4 text-left">Klatka</th>{/* NEW */}
              </tr>
            </thead>
            <tbody>
              {records.map((m) => (
                <tr key={m.id} className="border-t border-white/10">
                  <td className="py-2 pr-4">{m.date}</td>
                  <td className="py-2 pr-4">{m.payload.weightKg ?? '—'}</td>
                  <td className="py-2 pr-4">{m.payload.waistCm ?? '—'}</td>
                  <td className="py-2 pr-4">{m.payload.hipsCm ?? '—'}</td>
                  <td className="py-2 pr-4">{m.payload.chestCm ?? '—'}</td>{/* NEW */}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

