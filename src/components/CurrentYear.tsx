'use client';

import { useEffect, useState } from 'react';

/** Pages are prerendered, so the build-time year is refreshed in the browser. */
export function CurrentYear() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year}</span>;
}
