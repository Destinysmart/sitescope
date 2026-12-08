import { cn } from '../lib/utils';
import type { WebsiteStatus } from '../lib/supabase';

export function StatusBadge({ status }: { status: WebsiteStatus }) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium',
      status === 'online' && 'bg-green-100 text-green-700',
      status === 'down' && 'bg-red-100 text-red-700',
      status === 'warning' && 'bg-amber-100 text-amber-700',
      status === 'pending' && 'bg-gray-100 text-gray-600',
    )}>
      <span className={cn(
        'w-1.5 h-1.5 rounded-full',
        status === 'online' && 'bg-green-500',
        status === 'down' && 'bg-red-500',
        status === 'warning' && 'bg-amber-500',
        status === 'pending' && 'bg-gray-400',
      )} />
      {status === 'online' ? 'Online' : status === 'down' ? 'Down' : status === 'pending' ? 'Pending' : 'Warning'}
    </span>
  );
}
