import type { LucideIcon } from 'lucide-react';

interface SectionHeadingProps {
  icon: LucideIcon;
  label: string;
  title: string;
  description: string;
}

export function SectionHeading({
  icon: Icon,
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="space-y-4 text-center">
      <div className="inline-flex items-center gap-2">
        <Icon className="h-6 w-6 text-primary" />
        <span className="font-medium text-primary text-sm uppercase tracking-wide">
          {label}
        </span>
      </div>
      <h2 className="font-semibold text-3xl">{title}</h2>
      <p className="text-center text-lg text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}
