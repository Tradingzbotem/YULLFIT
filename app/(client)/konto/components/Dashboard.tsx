"use client";
import React, { Suspense } from 'react';
import DayPicker from './DayPicker';
import MacrosWidget from './MacrosWidget';
import WaterWidget from './WaterWidget';
import TrainingWidget from './TrainingWidget';
import SleepStressWidget from './SleepStressWidget';
import BodyMeasuresWidget from './BodyMeasuresWidget';
import Announcements from './Announcements';
import Trends from './Trends';
import ClientImportantNote from '@/components/client/ClientImportantNote';

type OverviewData = { sleepAvgMin7d: number; sleepAvgRating7d: number; activeGoals: number; lastWeight?: number; hasBaseline: boolean };

function OverviewPanel() {
  const [data, setData] = React.useState<OverviewData | null>(null);
  React.useEffect(() => {
    fetch('/api/overview').then((r) => r.json()).then(setData).catch(() => { });
  }, []);
  if (!data) return <div className="h-24 animate-pulse rounded-xl bg-white/10" />;
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white">
        <div className="text-white/60">Sen (7d)</div>
        <div className="mt-1">{data.sleepAvgMin7d} min • ocena {data.sleepAvgRating7d}/5</div>
      </div>
      <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white">
        <div className="text-white/60">Cele</div>
        <div className="mt-1">Aktywne: {data.activeGoals}</div>
      </div>
      <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white">
        <div className="text-white/60">Waga</div>
        <div className="mt-1">{data.lastWeight != null ? `${data.lastWeight} kg` : '—'}</div>
      </div>
    </div>
  );
}
import { useI18n } from '@/lib/i18n';

export default function Dashboard() {
  const { t } = useI18n();
  const [gate, setGate] = React.useState<OverviewData | null>(null);
  const [cert, setCert] = React.useState<{ unlocked: boolean } | null>(null);
  React.useEffect(() => {
    fetch('/api/overview').then((r) => r.json()).then(setGate).catch(() => { });
    fetch('/api/certificate-gate').then((r) => r.json()).then(setCert).catch(() => { });
  }, []);
  return (
    <section className="text-white relative">
      {!gate ? null : !gate.hasBaseline && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="mx-4 max-w-xl rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6 text-amber-100">
            <h3 className="text-xl font-bold text-amber-300">Uzupełnij informacje startowe</h3>
            <p className="mt-2 text-sm text-amber-100/90">
              Aby korzystać z panelu i dokładnie śledzić postępy, wypełnij pola: waga, talia, biodra, klatka piersiowa, staż treningowy, cel oraz krótki opis.
            </p>
            <a href="/konto/onboarding" className="mt-4 inline-block rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-black hover:bg-amber-400">Przejdź do formularza</a>
          </div>
        </div>
      )}
      <div className="mb-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">{t('ui_dashboard')}</h2>
          <p className="text-sm text-white/60">{t('ui_edit_today')}</p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={'/konto/modules'}
            title={'Aby otrzymać certyfikat, przejdź przez moduły i zalicz quizy'}
            className={[
              'rounded-xl border px-3 py-2 text-sm transition',
              'border-white/10 bg-white/5 text-white/80 hover:bg-white/10',
            ].join(' ')}
          >
            Osiągnij certyfikat
          </a>
          <DayPicker />
        </div>
      </div>

      {/* CLIENT NOTICE: banner above the dashboard */}
      <div className="mb-4">
        <ClientImportantNote />
      </div>

      {/* Onboarding/announcements moved higher for immediate visibility */}
      <div className="mb-4">
        <Announcements />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <MacrosWidget />
        <WaterWidget />
        <TrainingWidget />
        <SleepStressWidget />
        <BodyMeasuresWidget />
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
        <OverviewPanel />
      </div>
      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
        <Suspense fallback={<div className="h-40 animate-pulse rounded-xl bg-white/10" />}>
          <Trends />
        </Suspense>
      </div>
    </section>
  );
}


