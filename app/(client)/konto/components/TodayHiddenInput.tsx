'use client';

import React from 'react';

function getLocalIsoDate(): string {
  const now = new Date();
  const tzOffsetMin = now.getTimezoneOffset();
  const local = new Date(now.getTime() - tzOffsetMin * 60_000);
  return local.toISOString().slice(0, 10);
}

export default function TodayHiddenInput({ name = 'date' }: { name?: string }) {
  const [val, setVal] = React.useState<string>('');
  React.useEffect(() => {
    setVal(getLocalIsoDate());
  }, []);
  return <input type="hidden" name={name} value={val} />;
}


