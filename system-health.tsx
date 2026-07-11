'use client';

const services = [
  { name: 'API Gateway', uptime: '99.99%', status: 'healthy' },
  { name: 'Auth Service', uptime: '99.97%', status: 'healthy' },
  { name: 'Feed Service', uptime: '99.95%', status: 'healthy' },
  { name: 'Messaging', uptime: '99.98%', status: 'healthy' },
  { name: 'AI Service', uptime: '98.50%', status: 'warning' },
  { name: 'Database', uptime: '99.99%', status: 'healthy' },
];

const statusColors: Record<string, string> = {
  healthy: 'bg-emerald-500',
  warning: 'bg-amber-500',
  critical: 'bg-red-500',
};

export function SystemHealth() {
  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="p-5 border-b border-border">
        <h3 className="font-semibold">System Health</h3>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4">
        {services.map((service) => (
          <div key={service.name} className="bg-background rounded-lg p-3 text-center">
            <div className={`w-2 h-2 rounded-full mx-auto mb-2 ${statusColors[service.status]}`} />
            <p className="text-xs font-medium">{service.name}</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">{service.uptime}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
