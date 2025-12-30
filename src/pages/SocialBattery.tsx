import React, { useState } from 'react';
import { Battery, BatteryLow, BatteryMedium, BatteryFull, Coffee, LogOut, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/contexts/AppContext';
import { BottomNav } from '@/components/BottomNav';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

export default function SocialBattery() {
  const { t } = useApp();
  const [batteryLevel, setBatteryLevel] = useState(75);
  const [limit, setLimit] = useState(30);

  const getBatteryIcon = () => {
    if (batteryLevel <= 25) return BatteryLow;
    if (batteryLevel <= 60) return BatteryMedium;
    return BatteryFull;
  };

  const getBatteryGradient = () => {
    if (batteryLevel <= 25) return 'gradient-sunset';
    if (batteryLevel <= 60) return 'gradient-warm';
    return 'gradient-success';
  };

  const drainBattery = (amount: number) => {
    setBatteryLevel(Math.max(0, batteryLevel - amount));
  };

  const takeBreak = () => {
    toast({
      title: t('battery.break'),
      description: "Taking a 5-minute break. You deserve it.",
    });
    drainBattery(10);
  };

  const doneForToday = () => {
    setBatteryLevel(0);
    toast({
      title: t('battery.done'),
      description: t('battery.notification'),
    });
  };

  const BatteryIcon = getBatteryIcon();

  return (
    <div className="min-h-screen pb-32">
      {/* Animated background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-success/10 blur-3xl" />
        <div className="absolute bottom-40 -left-20 w-48 h-48 rounded-full bg-warning/10 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 gradient-warm p-6 pt-8 text-white rounded-b-3xl">
        <div className="flex items-center gap-3 mb-1">
          <Zap className="w-5 h-5" />
          <p className="text-white/70 text-sm font-medium">{t('app.name')}</p>
        </div>
        <h1 className="text-2xl font-bold font-display">{t('battery.title')}</h1>
      </header>

      <main className="relative z-10 px-6 py-6">
        {/* Battery Display */}
        <div className="glass rounded-3xl p-8 border border-border/50 mb-8">
          <div className="flex items-center justify-center mb-8">
            <div className={cn(
              'w-32 h-32 rounded-full flex items-center justify-center',
              getBatteryGradient(),
              'shadow-glow'
            )}>
              <BatteryIcon className="w-16 h-16 text-white" />
            </div>
          </div>

          {/* Battery Bar */}
          <div className="relative h-10 bg-muted rounded-full overflow-hidden mb-4">
            <div
              className={cn(
                'h-full transition-all duration-500 ease-out rounded-full',
                getBatteryGradient()
              )}
              style={{ width: `${batteryLevel}%` }}
            />
            {/* Limit marker */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-foreground/50 rounded-full"
              style={{ left: `${limit}%` }}
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-medium text-muted-foreground">
                Limit
              </div>
            </div>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">0%</span>
            <span className={cn(
              'font-bold text-2xl font-display',
              batteryLevel <= 25 ? 'text-emergency' :
              batteryLevel <= 60 ? 'text-warning' : 'text-success'
            )}>
              {batteryLevel}%
            </span>
            <span className="text-muted-foreground">100%</span>
          </div>
        </div>

        {/* Limit Slider */}
        <div className="glass rounded-2xl p-6 border border-border/50 mb-6">
          <label className="block text-sm font-medium mb-4">
            {t('battery.setLimit')}: <span className="text-primary font-bold">{limit}%</span>
          </label>
          <input
            type="range"
            min="10"
            max="90"
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
            className="w-full h-3 bg-muted rounded-full appearance-none cursor-pointer accent-primary"
          />
          <p className="text-sm text-muted-foreground mt-3">
            We'll remind you when you hit your limit.
          </p>
        </div>

        {/* Quick Drain Actions */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {[
            { emoji: '🗣️', label: 'Small talk', drain: 5 },
            { emoji: '👥', label: 'Group chat', drain: 15 },
            { emoji: '🎭', label: 'Being "on"', drain: 25 },
            { emoji: '📸', label: 'Photos', drain: 10 },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => drainBattery(item.drain)}
              className="p-4 glass rounded-2xl border border-border/50 text-center hover:shadow-card transition-all group"
            >
              <span className="text-2xl mb-2 block group-hover:scale-125 transition-transform">{item.emoji}</span>
              <span className="text-sm font-medium block">{item.label}</span>
              <span className="text-xs text-emergency font-medium">-{item.drain}%</span>
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button variant="ocean" size="lg" onClick={takeBreak} className="w-full">
            <Coffee className="w-5 h-5" />
            {t('battery.break')}
          </Button>
          <Button
            variant={batteryLevel <= 25 ? 'emergency' : 'outline'}
            size="lg"
            onClick={doneForToday}
            className="w-full"
          >
            <LogOut className="w-5 h-5" />
            {t('battery.done')}
          </Button>
        </div>

        {batteryLevel <= limit && batteryLevel > 0 && (
          <div className="mt-6 p-4 glass border-2 border-warning/50 rounded-2xl text-center">
            <p className="text-warning font-medium">{t('battery.notification')}</p>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
