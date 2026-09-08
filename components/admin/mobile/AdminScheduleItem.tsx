import type { PtSlotView } from '@/lib/calendar';

function bookerName(slot: PtSlotView) {
  return slot.bookedByName?.trim() || slot.bookedBy || 'Klientka';
}

export default function AdminScheduleItem({
  slot,
  onSelect,
}: {
  slot: PtSlotView;
  onSelect: (slot: PtSlotView) => void;
}) {
  const booked = slot.status === 'booked';

  return (
    <button
      type="button"
      onClick={() => onSelect(slot)}
      className={`flex min-h-14 w-full items-center gap-3 rounded-[18px] border px-4 py-3 text-left ${
        booked
          ? 'border-[rgba(180,150,120,0.28)] bg-[rgba(160,130,100,0.18)]'
          : 'border-white/14 bg-white/8'
      }`}
    >
      <span className="w-14 shrink-0 text-[1.05rem] font-semibold tabular-nums text-white">
        {slot.time}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[0.975rem] font-semibold text-white">
          {booked ? bookerName(slot) : 'Wolny termin'}
        </span>
        {booked ? (
          <span className="mt-0.5 block truncate text-[0.8125rem] text-white/70">Trening personalny</span>
        ) : (
          <span className="mt-0.5 block text-[0.8125rem] text-white/60">Do rezerwacji</span>
        )}
      </span>
    </button>
  );
}
