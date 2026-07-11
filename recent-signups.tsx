'use client';

import { ArrowUpRight } from 'lucide-react';

const users = [
  { name: 'Rahim Ahmed', handle: '@rahim_ahmed', location: 'Dhaka, BD', time: '2m ago' },
  { name: 'Fatima Khan', handle: '@fatima.k', location: 'Chittagong, BD', time: '5m ago' },
  { name: 'Tech Startup Inc', handle: '@techstartup', location: 'Business', time: '12m ago' },
  { name: 'Nadia Islam', handle: '@nadia_i', location: 'Sylhet, BD', time: '18m ago' },
];

export function RecentSignups() {
  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="p-5 border-b border-border flex items-center justify-between">
        <h3 className="font-semibold">Recent Signups</h3>
        <button className="text-bongo-green text-sm font-medium hover:underline">View all</button>
      </div>
      <div className="divide-y divide-border">
        {users.map((user) => (
          <div key={user.handle} className="p-4 flex items-center gap-3 hover:bg-secondary/50 transition-colors">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-bongo-green to-bongo-red flex items-center justify-center text-white font-bold text-xs">
              {user.name[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.handle} · {user.location}</p>
            </div>
            <span className="text-xs text-muted-foreground">{user.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
