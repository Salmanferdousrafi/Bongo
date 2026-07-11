'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

const data = [
  { date: 'Jun 15', users: 1800000 },
  { date: 'Jun 18', users: 1850000 },
  { date: 'Jun 21', users: 1920000 },
  { date: 'Jun 24', users: 1980000 },
  { date: 'Jun 27', users: 2100000 },
  { date: 'Jun 30', users: 2200000 },
  { date: 'Jul 03', users: 2320000 },
  { date: 'Jul 06', users: 2400000 },
];

export function UserGrowthChart() {
  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold">User Growth</h3>
        <div className="flex gap-2">
          {['7D', '30D', '90D'].map((period) => (
            <button
              key={period}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                period === '30D' ? 'bg-bongo-green text-white' : 'bg-secondary text-muted-foreground hover:text-foreground'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#006A4E" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#006A4E" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
          <XAxis dataKey="date" stroke="#6B7280" fontSize={12} tickLine={false} />
          <YAxis stroke="#6B7280" fontSize={12} tickLine={false} tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1A1A1A',
              border: '1px solid #262626',
              borderRadius: '8px',
              fontSize: '12px',
            }}
            formatter={(value: any) => [`${(value / 1000000).toFixed(2)}M users`, 'Total Users']}
          />
          <Area type="monotone" dataKey="users" stroke="#006A4E" strokeWidth={2} fill="url(#colorUsers)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
