import { Suspense } from 'react';
import PanelShell from '@/components/panel/PanelShell';
import {
  getCanChatWithYuliia,
  getPanelHeaderUser,
  getPanelNotifications,
  getPanelTrainingNotices,
  getUnreadCoachMessage,
} from '@/app/(site)/konto/actions';

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const [{ upcoming, availableSlots }, unreadCoachMessage, headerUser, notifications, canChatWithYuliia] =
    await Promise.all([
      getPanelTrainingNotices(),
      getUnreadCoachMessage(),
      getPanelHeaderUser(),
      getPanelNotifications(),
      getCanChatWithYuliia(),
    ]);

  return (
    <Suspense
      fallback={
        <main className="landing-page min-h-screen w-full px-3 pb-10 pt-24 antialiased sm:px-5 sm:pt-28">
          <div className="landing-glass-shell mx-auto w-full max-w-[1120px] min-h-[40vh]" />
        </main>
      }
    >
      <PanelShell
        upcoming={upcoming}
        availableSlots={availableSlots}
        unreadCoachMessage={unreadCoachMessage}
        headerUser={headerUser}
        notifications={notifications}
        canChatWithYuliia={canChatWithYuliia}
      >
        {children}
      </PanelShell>
    </Suspense>
  );
}
