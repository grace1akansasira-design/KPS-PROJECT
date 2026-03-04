import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'destructive' | 'accent';
}

export function StatCard({ title, value, icon: Icon, trend, variant = 'default' }: StatCardProps) {
  const cardStyles = {
    default: 'bg-card border-border hover:border-primary/30',
    primary: 'bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-primary/25 hover:border-primary/40',
    success: 'bg-gradient-to-br from-success/10 via-success/5 to-transparent border-success/25 hover:border-success/40',
    warning: 'bg-gradient-to-br from-warning/10 via-warning/5 to-transparent border-warning/25 hover:border-warning/40',
    destructive: 'bg-gradient-to-br from-destructive/10 via-destructive/5 to-transparent border-destructive/25 hover:border-destructive/40',
    accent: 'bg-gradient-to-br from-accent/10 via-accent/5 to-transparent border-accent/25 hover:border-accent/40',
  };

  const iconContainerStyles = {
    default: 'bg-muted text-muted-foreground',
    primary: 'bg-primary text-primary-foreground shadow-lg shadow-primary/25',
    success: 'bg-success text-success-foreground shadow-lg shadow-success/25',
    warning: 'bg-warning text-warning-foreground shadow-lg shadow-warning/25',
    destructive: 'bg-destructive text-destructive-foreground shadow-lg shadow-destructive/25',
    accent: 'bg-accent text-accent-foreground shadow-lg shadow-accent/25',
  };

  const valueStyles = {
    default: 'text-foreground',
    primary: 'text-primary',
    success: 'text-success',
    warning: 'text-warning',
    destructive: 'text-destructive',
    accent: 'text-accent-foreground',
  };

  return (
    <div className={cn(
      "relative overflow-hidden rounded-xl border p-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 group",
      cardStyles[variant]
    )}>
      {/* Decorative corner accent */}
      <div className={cn(
        "absolute top-0 right-0 w-20 h-20 rounded-bl-[4rem] opacity-[0.07]",
        variant === 'primary' && 'bg-primary',
        variant === 'success' && 'bg-success',
        variant === 'warning' && 'bg-warning',
        variant === 'destructive' && 'bg-destructive',
        variant === 'accent' && 'bg-accent',
        variant === 'default' && 'bg-muted-foreground',
      )} />

      <div className="flex items-start justify-between relative z-10">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {title}
          </p>
          <p className={cn("text-3xl font-bold font-serif tracking-tight", valueStyles[variant])}>
            {value}
          </p>
          {trend && (
            <div className={cn(
              "inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full mt-1",
              trend.isPositive
                ? "bg-success/10 text-success"
                : "bg-destructive/10 text-destructive"
            )}>
              {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}%
            </div>
          )}
        </div>
        <div className={cn(
          "p-2.5 rounded-xl transition-transform duration-300 group-hover:scale-110",
          iconContainerStyles[variant]
        )}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}
