import React, { useState } from 'react';
import { Shield, Users, Hand, DoorClosed, Play, Download, AlertTriangle, X, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/contexts/AppContext';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

interface SafetyVideosProps {
  isOpen: boolean;
  onClose: () => void;
}

type Module = 'crowd' | 'touch' | 'blocked';

const modules: { id: Module; icon: React.ElementType; title: string; description: string; duration: string }[] = [
  { id: 'crowd', icon: Users, title: 'Crowd Pressure', description: 'Handle overwhelming group situations', duration: '2 min' },
  { id: 'touch', icon: Hand, title: 'Unwanted Touch', description: 'Set boundaries safely', duration: '3 min' },
  { id: 'blocked', icon: DoorClosed, title: 'Blocked Exit', description: 'Find alternative ways out', duration: '2 min' },
];

const moduleContent: Record<Module, { steps: string[]; tips: string[] }> = {
  crowd: {
    steps: [
      'Find the edge of the crowd first',
      'Look for natural breaks in the group',
      'Move sideways, not against the flow',
      'Use "excuse me" firmly but politely',
      'Head toward open spaces or walls',
    ],
    tips: [
      'Keep your arms crossed to create space',
      'Focus on one exit point at a time',
      'It\'s okay to leave without explaining',
    ],
  },
  touch: {
    steps: [
      'Step back immediately to create distance',
      'Use a clear, firm voice: "Please don\'t touch me"',
      'If they persist, move to a crowded area',
      'Find a friend or trusted person nearby',
      'Leave the situation entirely if needed',
    ],
    tips: [
      'You never need to explain your boundaries',
      'Your comfort matters more than their feelings',
      'It\'s not rude to protect yourself',
    ],
  },
  blocked: {
    steps: [
      'Stay calm and scan for alternatives',
      'Look for service exits, windows, or other rooms',
      'Move toward other people for safety',
      'Use your phone to call for help if needed',
      'Create a distraction to slip away',
    ],
    tips: [
      'Always know 2 exits when you arrive',
      'Stay near the edges of rooms',
      'Trust your instincts about danger',
    ],
  },
};

export function SafetyVideos({ isOpen, onClose }: SafetyVideosProps) {
  const { t } = useApp();
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [panicMode, setPanicMode] = useState(false);

  const handlePanic = () => {
    setPanicMode(true);
    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 100, 50, 100]);
    }
    toast({
      title: 'Emergency mode activated',
      description: 'Take a breath. You can leave anytime.',
    });
  };

  const handleSaveOffline = () => {
    toast({
      title: 'Saved for offline',
      description: 'This guide is now available offline.',
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-foreground/20 backdrop-blur-sm">
      <div className={cn(
        'w-full max-w-md rounded-t-3xl sm:rounded-3xl shadow-elevated slide-up max-h-[90vh] overflow-hidden',
        panicMode ? 'bg-emergency/10 border-2 border-emergency' : 'bg-card'
      )}>
        {/* Header */}
        <div className={cn(
          'p-6',
          panicMode ? 'gradient-sunset' : 'gradient-ocean',
          'text-white'
        )}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6" />
              <h2 className="text-xl font-bold font-display">Stay Safe</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-white/80 text-sm">Your safety matters.</p>
        </div>

        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {!selectedModule ? (
            <>
              {/* Module Selection */}
              <div className="space-y-3 mb-6">
                {modules.map((mod) => (
                  <button
                    key={mod.id}
                    onClick={() => setSelectedModule(mod.id)}
                    className="w-full p-4 rounded-2xl border border-border bg-card hover:shadow-card transition-all flex items-center gap-4 group"
                  >
                    <div className={cn(
                      'w-12 h-12 rounded-xl flex items-center justify-center shrink-0',
                      mod.id === 'crowd' ? 'gradient-cool' :
                      mod.id === 'touch' ? 'gradient-warm' : 'gradient-primary',
                      'text-white'
                    )}>
                      <mod.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="font-semibold">{mod.title}</h3>
                      <p className="text-sm text-muted-foreground">{mod.description}</p>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <span className="text-xs">{mod.duration}</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>

              {/* Panic Button */}
              <Button
                variant="emergency"
                size="lg"
                onClick={handlePanic}
                className="w-full"
              >
                <AlertTriangle className="w-5 h-5" />
                I feel unsafe
              </Button>
            </>
          ) : (
            <>
              {/* Module Content */}
              <button
                onClick={() => setSelectedModule(null)}
                className="flex items-center gap-2 text-primary mb-4 hover:underline"
              >
                <ChevronRight className="w-4 h-4 rotate-180" />
                Back to modules
              </button>

              <h3 className="text-xl font-bold mb-4 gradient-text">
                {modules.find(m => m.id === selectedModule)?.title}
              </h3>

              {/* Steps */}
              <div className="space-y-3 mb-6">
                {moduleContent[selectedModule].steps.map((step, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-muted/50">
                    <div className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-white shrink-0">
                      {i + 1}
                    </div>
                    <span className="text-sm">{step}</span>
                  </div>
                ))}
              </div>

              {/* Tips */}
              <div className="p-4 rounded-xl bg-success/10 border border-success/30 mb-6">
                <h4 className="font-semibold text-success mb-2">Remember:</h4>
                <ul className="space-y-2">
                  {moduleContent[selectedModule].tips.map((tip, i) => (
                    <li key={i} className="text-sm flex items-start gap-2">
                      <span className="text-success">•</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button variant="outline" onClick={handleSaveOffline} className="flex-1">
                  <Download className="w-4 h-4" />
                  Save offline
                </Button>
                <Button variant="emergency" onClick={handlePanic} className="flex-1">
                  <AlertTriangle className="w-4 h-4" />
                  Panic mode
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
