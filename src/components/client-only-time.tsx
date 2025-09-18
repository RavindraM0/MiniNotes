'use client';

import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';

interface ClientOnlyTimeProps {
  timestamp: number;
  className?: string;
}

export function ClientOnlyTime({ timestamp, className }: ClientOnlyTimeProps) {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return <p className={cn(className, 'w-[70px]')}></p>;
  }

  return (
    <p className={cn(className)}>
      {formatDistanceToNow(new Date(timestamp), { addSuffix: true })}
    </p>
  );
}
