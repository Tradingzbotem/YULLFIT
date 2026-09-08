'use client';

import { useEffect } from 'react';
import { markCoachChatSeenAction } from '@/app/(site)/konto/actions';

export default function MarkCoachChatSeen() {
  useEffect(() => {
    void markCoachChatSeenAction();
  }, []);

  return null;
}
