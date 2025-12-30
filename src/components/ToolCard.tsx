import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ToolCardProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  onClick: () => void;
  variant?: 'default' | 'emergency' | 'success' | 'warning' | 'ocean' | 'sunset';
  className?: string;
}

export function ToolCard({ 
  icon: Icon, 
  title, 
  description, 
  onClick, 
  variant = 'default',
  className 
}: ToolCardProps) {
  const variantStyles = {
    default: 'glass border-border/50 hover:border-primary/40 hover:shadow-glow',
    emergency: 'bg-gradient-to-br from-emergency/20 to-warning/10 border-emergency/40 hover:border-emergency/60',
    success: 'bg-gradient-to-br from-success/20 to-success/5 border-success/40 hover:border-success/60',
    warning: 'bg-gradient-to-br from-warning/20 to-accent/10 border-warning/40 hover:border-warning/60',
    ocean: 'bg-gradient-to-br from-primary/20 to-success/10 border-primary/40 hover:border-primary/60',
    sunset: 'bg-gradient-to-br from-accent/20 to-emergency/10 border-accent/40 hover:border-accent/60',
  };

  const iconStyles = {
    default: 'gradient-primary text-primary-foreground',
    emergency: 'gradient-sunset text-white',
    success: 'gradient-success text-white',
    warning: 'gradient-warm text-white',
    ocean: 'gradient-ocean text-white',
    sunset: 'gradient-warm text-white',
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full p-5 rounded-2xl border shadow-card',
        'transition-all duration-300 ease-out',
        'hover:shadow-elevated hover:scale-[1.02] active:scale-[0.98]',
        'flex items-center gap-4 text-left group',
        variantStyles[variant],
        className
      )}
    >
      <div className={cn(
        'w-14 h-14 rounded-xl flex items-center justify-center shrink-0 shadow-soft',
        'transition-transform duration-300 group-hover:scale-110',
        iconStyles[variant]
      )}>
        <Icon className="w-7 h-7" />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-foreground text-lg">{title}</h3>
        {description && (
          <p className="text-sm text-muted-foreground mt-0.5 truncate">{description}</p>
        )}
      </div>
    </button>
  );
}
