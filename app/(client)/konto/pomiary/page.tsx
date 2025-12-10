export const dynamic = 'force-dynamic';
export const revalidate = 0;
import { listMeasures, saveMeasure } from '@/app/(client)/konto/actions/measures';
import { uploadBlob } from '@/lib/blob';
import type { DbRecord } from '@/lib/db';
import type { MeasureEntry } from '@/lib/schemas/konto';
import { revalidatePath } from 'next/cache';

export default async function MeasuresPage() {
  const today = new Date().toISOString().slice(0, 10);
  const rows = await listMeasures(10);
  const last = (rows[0]?.payload as MeasureEntry) ?? undefined;

  return (
    <main className="text-white">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-lg font-semibold">Pomiary i zdjęcia</h1>
        {last?.weightKg != null && <div className="text-sm text-white/60">Ostatnia waga: {last.weightKg} kg</div>}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
          <h2 className="mb-2 text-sm font-semibold">Dodaj pomiar</h2>
          <form
            action={async (formData: FormData) => {
              'use server';
              await saveMeasure(undefined, formData);
            }}
            className="grid grid-cols-2 gap-2"
          >
            <input type="hidden" name="date" value={today} />
            <input name="weightKg" placeholder="waga (kg)" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
            <input name="waistCm" placeholder="talia (cm)" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
            <input name="hipsCm" placeholder="biodra (cm)" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
            <input name="chestCm" placeholder="klatka (cm)" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
            <div className="col-span-2 mt-2 text-white/70 text-sm">Maksima siłowe</div>
            <input name="squatKg" placeholder="przysiad (kg)" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
            <input name="benchKg" placeholder="wyciskanie leżąc (kg)" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
            <input name="deadliftKg" placeholder="martwy ciąg (kg)" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
            <div className="col-span-2 mt-2 text-white/70 text-sm">Bieganie</div>
            <input name="run5kMin" placeholder="5 km (minuty)" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
            <input name="run10kMin" placeholder="10 km (minuty)" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
            <input name="runCooperM" placeholder="Test Coopera (metry)" className="rounded-xl border border-white/10 bg-white/10 p-2 text-white placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
            <button className="col-span-2 rounded-xl bg-gradient-to-br from-fuchsia-600 to-violet-600 px-4 py-2 text-white">Zapisz</button>
          </form>

          <h3 className="mt-4 text-sm font-semibold">Ostatnie wpisy</h3>
          <table className="mt-2 w-full text-left text-sm">
            <thead className="text-white/60">
              <tr>
                <th className="py-1">Data</th>
                <th className="py-1">Waga</th>
                <th className="py-1">Talia</th>
                <th className="py-1">Biodra</th>
                <th className="py-1">Klatka</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r: DbRecord<MeasureEntry>) => (
                <tr key={r.id} className="border-t border-white/10">
                  <td className="py-1">{r.date}</td>
                  <td className="py-1">{r.payload.weightKg ?? '-'}</td>
                  <td className="py-1">{r.payload.waistCm ?? '-'}</td>
                  <td className="py-1">{r.payload.hipsCm ?? '-'}</td>
                  <td className="py-1">{r.payload.chestCm ?? '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
          <h2 className="mb-2 text-sm font-semibold">Zdjęcia postępów (mock)</h2>
          <form
            action={async (formData: FormData) => {
              'use server';
              const file = formData.get('file');
              if (file && typeof file === 'object') {
                await uploadBlob(file as unknown as File);
              }
              revalidatePath('/konto/pomiary');
            }}
          >
            <input name="file" type="file" className="w-full rounded-xl border border-white/10 bg-white/10 p-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60" />
            <button className="mt-2 rounded-xl bg-gradient-to-br from-fuchsia-600 to-violet-600 px-4 py-2 text-white">Wyślij</button>
          </form>
          <p className="mt-2 text-xs text-white/60">Integracja S3/Vercel Blob w pliku <code>lib/blob.ts</code> (TODO). Wymaga ENV <code>BLOB_READ_WRITE_TOKEN</code>.</p>
        </section>
      </div>
    </main>
  );
}


