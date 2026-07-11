'use client';

import { Users, Activity, FileText, DollarSign } from 'lucide-react';

const stats = [
  { label: 'Total Users', value: '2.4M', change: '+12.5%', icon: Users, color: 'bg-emerald-500/10 text-emerald-500' },
  { label: 'Daily Active', value: '847K', change: '+8.2%', icon: Activity, color: 'bg-blue-500/10 text-blue-500' },
  { label: 'Posts Today', value: '1.2M', change: '+23.1%', icon: FileText, color: 'bg-red-500/10 text-red-500' },
  { label: 'Revenue (MTD)', value: '$482K', change: '+15.7%', icon: DollarSign, color: 'bg-amber-500/10 text-amber-500' },
];

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded-full">
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
          </div>
        );
      })}
    </div>
  );
}
