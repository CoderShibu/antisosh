import React, { useState } from 'react';
import { DoorOpen, Navigation, Users, X, Check, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/contexts/AppContext';
import { BottomNav } from '@/components/BottomNav';
import { cn } from '@/lib/utils';

type ExitState = 'ready' | 'navigating' | 'complete';

export default function SafeExit() {
  const { t } = useApp();
  const [exitState, setExitState] = useState<ExitState>('ready');
  const [avoidCrowds, setAvoidCrowds] = useState(true);

  const startNavigation = () => {
    setExitState('navigating');
    setTimeout(() => {
      setExitState('complete');
    }, 5000);
  };

  const cancelNavigation = () => {
    setExitState('ready');
  };

  const reset = () => {
    setExitState('ready');
  };

  return (
    <div className="min-h-screen pb-32">
      {/* Animated background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-success/10 blur-3xl" />
        <div className="absolute bottom-40 -left-20 w-48 h-48 rounded-full bg-primary/10 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 gradient-success p-6 pt-8 text-white rounded-b-3xl">
        <div className="flex items-center gap-3 mb-1">
          <MapPin className="w-5 h-5" />
          <p className="text-white/70 text-sm font-medium">{t('app.name')}</p>
        </div>
        <h1 className="text-2xl font-bold font-display">{t('exit.title')}</h1>
      </header>

      <main className="relative z-10 px-6 py-6">
        {exitState === 'ready' && (
          <div className="space-y-6 fade-in">
            {/* Exit Preview */}
            <div className="glass rounded-3xl p-8 border border-border/50">
              <div className="w-24 h-24 rounded-2xl gradient-success flex items-center justify-center mx-auto mb-6 shadow-glow">
                <DoorOpen className="w-12 h-12 text-white" />
              </div>
              <p className="text-center text-muted-foreground mb-6">
                Find the nearest quiet exit and get directions to leave safely.
              </p>

              {/* Crowd Toggle */}
              <button
                onClick={() => setAvoidCrowds(!avoidCrowds)}
                className={cn(
                  'w-full p-4 rounded-2xl border-2 transition-all flex items-center justify-between',
                  avoidCrowds
                    ? 'border-primary gradient-primary/10'
                    : 'border-border glass'
                )}
              >
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5" />
                  <span className="font-medium">{t('exit.avoid')}</span>
                </div>
                <div className={cn(
                  'w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all',
                  avoidCrowds ? 'border-primary gradient-primary' : 'border-muted-foreground'
                )}>
                  {avoidCrowds && <Check className="w-4 h-4 text-white" />}
                </div>
              </button>
            </div>

            <Button size="xl" onClick={startNavigation} className="w-full">
              <Navigation className="w-5 h-5" />
              {t('exit.guide')}
            </Button>
          </div>
        )}

        {exitState === 'navigating' && (
          <div className="space-y-6 fade-in">
            {/* Navigation Visual */}
            <div className="glass rounded-3xl p-8 border border-border/50">
              <div className="relative w-full h-48 bg-muted/50 rounded-2xl overflow-hidden mb-6">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative flex items-center gap-3">
                    {/* Animated path */}
                    <div className="w-5 h-5 rounded-full gradient-primary animate-pulse shadow-glow" />
                    <div className="w-16 h-1.5 gradient-primary rounded-full opacity-70" />
                    <div className="w-4 h-4 rounded-full gradient-cool animate-pulse" style={{ animationDelay: '0.3s' }} />
                    <div className="w-16 h-1.5 gradient-cool rounded-full opacity-70" />
                    <div className="w-4 h-4 rounded-full gradient-ocean animate-pulse" style={{ animationDelay: '0.6s' }} />
                    <div className="w-16 h-1.5 gradient-ocean rounded-full opacity-70" />
                    <div className="w-6 h-6 rounded-full gradient-success flex items-center justify-center shadow-glow">
                      <DoorOpen className="w-3 h-3 text-white" />
                    </div>
                  </div>
                </div>

                {avoidCrowds && (
                  <div className="absolute top-4 right-4 px-3 py-1.5 gradient-success text-white text-xs font-medium rounded-full flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    Avoiding crowds
                  </div>
                )}
              </div>

              <div className="text-center">
                <p className="text-lg font-bold mb-1">Finding your exit...</p>
                <p className="text-muted-foreground text-sm">Follow the path to safety</p>
              </div>
            </div>

            {/* Direction Cards */}
            <div className="space-y-3">
              {[
                { num: 1, text: 'Head towards the back of the room', active: true },
                { num: 2, text: 'Turn left at the hallway', active: false },
                { num: 3, text: 'Exit through the side door', active: false },
              ].map((step) => (
                <div
                  key={step.num}
                  className={cn(
                    'p-4 rounded-xl flex items-center gap-4 transition-all',
                    step.active
                      ? 'glass border border-primary/30 shadow-soft'
                      : 'bg-muted/30 opacity-60'
                  )}
                >
                  <div className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold',
                    step.active ? 'gradient-primary text-white' : 'bg-muted text-muted-foreground'
                  )}>
                    {step.num}
                  </div>
                  <p className={step.active ? 'font-medium' : 'text-muted-foreground'}>{step.text}</p>
                </div>
              ))}
            </div>

            <Button variant="outline" size="lg" onClick={cancelNavigation} className="w-full">
              <X className="w-5 h-5" />
              {t('exit.cancel')}
            </Button>
          </div>
        )}

        {exitState === 'complete' && (
          <div className="text-center py-12 fade-in">
            <div className="w-28 h-28 rounded-full gradient-success flex items-center justify-center mx-auto mb-6 shadow-glow">
              <Check className="w-14 h-14 text-white" />
            </div>
            <h2 className="text-3xl font-bold font-display mb-2">{t('exit.complete')}</h2>
            <p className="text-muted-foreground mb-8">
              Take a deep breath. You did great.
            </p>
            <Button variant="calm" size="lg" onClick={reset}>
              Back to safety tools
            </Button>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
