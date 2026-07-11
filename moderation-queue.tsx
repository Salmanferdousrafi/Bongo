'use client';

import { AlertTriangle, Check, X } from 'lucide-react';

const items = [
  { id: 1, type: 'Reported Post', detail: 'Spam · 5 reports', severity: 'high', time: '1h ago' },
  { id: 2, type: 'AI Flagged', detail: 'Potential misinformation · 87% confidence', severity: 'medium', time: '2h ago' },
  { id: 3, type: 'User Appeal', detail: 'Account suspension appeal', severity: 'low', time: '2d ago' },
  { id: 4, type: 'Copyright Claim', detail: 'DMCA takedown request', severity: 'high', time: '3h ago' },
];

const severityColors: Record<string, string> = {
  high: 'border-l-red-500',
  medium: 'border-l-amber-500',
  low: 'border-l-blue-500',
};

export function ModerationQueue() {
  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="p-5 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold">Moderation Queue</h3>
          <span className="bg-bongo-red text-white text-xs font-bold px-2 py-0.5 rounded-full">24 pending</span>
        </div>
      </div>
      <div className="divide-y divide-border">
        {items.map((item) => (
          <div key={item.id} className={`p-4 border-l-2 ${severityColors[item.severity]} hover:bg-secondary/50 transition-colors`}>
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm font-medium">{item.type}</p>
              <span className="text-xs text-muted-foreground">{item.time}</span>
            </div>
            <p className="text-xs text-muted-foreground mb-3">{item.detail}</p>
            <div className="flex gap-2">
              <button className="flex items-center gap-1 px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-md text-xs font-medium hover:bg-emerald-500/20 transition-colors">
                <Check className="w-3 h-3" />
                Approve
              </button>
              <button className="flex items-center gap-1 px-3 py-1 bg-red-500/10 text-red-500 rounded-md text-xs font-medium hover:bg-red-500/20 transition-colors">
                <X className="w-3 h-3" />
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
