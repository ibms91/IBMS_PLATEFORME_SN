import { MapPin, Monitor } from 'lucide-react';

export function FormatBadge({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex flex-wrap items-center gap-2 text-xs font-semibold ${className}`}>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-ibms-blue px-3 py-1 text-white">
        <MapPin className="h-3.5 w-3.5" />
        Présentiel
      </span>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-ibms-blue/25 bg-ibms-blue/5 px-3 py-1 text-ibms-blue">
        <Monitor className="h-3.5 w-3.5" />
        Option en ligne
      </span>
    </span>
  );
}
