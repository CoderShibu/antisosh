import React, { useState, useEffect } from 'react';
import { Phone, PhoneOff, User, Briefcase, Users, AlertTriangle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/contexts/AppContext';
import { cn } from '@/lib/utils';

interface FakeCallScreenProps {
  isOpen: boolean;
  onClose: () => void;
}

type CallerType = 'friend' | 'parent' | 'work' | 'emergency';
type CallState = 'setup' | 'countdown' | 'ringing' | 'active';

const callerDetails: Record<CallerType, { name: string; icon: React.ElementType }> = {
  friend: { name: 'Alex', icon: Users },
  parent: { name: 'Mom', icon: User },
  work: { name: 'Office', icon: Briefcase },
  emergency: { name: 'Emergency', icon: AlertTriangle },
};

export function FakeCallScreen({ isOpen, onClose }: FakeCallScreenProps) {
  const { t } = useApp();
  const [caller, setCaller] = useState<CallerType>('friend');
  const [delay, setDelay] = useState<number>(5);
  const [callState, setCallState] = useState<CallState>('setup');
  const [countdown, setCountdown] = useState(0);
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    if (callState === 'countdown' && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (callState === 'countdown' && countdown === 0) {
      setCallState('ringing');
      // Vibrate if available
      if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200, 100, 200]);
      }
    }
  }, [callState, countdown]);

  useEffect(() => {
    if (callState === 'active') {
      const timer = setInterval(() => setCallDuration(d => d + 1), 1000);
      return () => clearInterval(timer);
    }
  }, [callState]);

  const startCall = () => {
    setCountdown(delay);
    setCallState('countdown');
  };

  const answerCall = () => {
    setCallState('active');
    setCallDuration(0);
  };

  const endCall = () => {
    setCallState('setup');
    setCallDuration(0);
    onClose();
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  const CallerIcon = callerDetails[caller].icon;

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col">
      {/* Close button for setup */}
      {callState === 'setup' && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      )}

      {callState === 'setup' && (
        <div className="flex-1 flex flex-col p-6 pt-16 max-w-md mx-auto w-full slide-up">
          <h1 className="text-2xl font-bold text-center mb-2">{t('fakeCall.title')}</h1>
          <p className="text-muted-foreground text-center mb-8">{t('fakeCall.microcopy')}</p>

          {/* Caller Selection */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {(['friend', 'parent', 'work', 'emergency'] as CallerType[]).map((type) => {
              const Icon = callerDetails[type].icon;
              return (
                <button
                  key={type}
                  onClick={() => setCaller(type)}
                  className={cn(
                    'p-4 rounded-2xl border-2 transition-all duration-300',
                    'flex flex-col items-center gap-2',
                    caller === type
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/30'
                  )}
                >
                  <Icon className="w-6 h-6" />
                  <span className="font-medium">{t(`fakeCall.${type}`)}</span>
                </button>
              );
            })}
          </div>

          {/* Delay Selection */}
          <div className="space-y-3 mb-8">
            {[5, 10, 30].map((sec) => (
              <button
                key={sec}
                onClick={() => setDelay(sec)}
                className={cn(
                  'w-full p-4 rounded-xl border-2 transition-all duration-300',
                  'font-medium text-center',
                  delay === sec
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/30'
                )}
              >
                {t(`fakeCall.${sec}sec`)}
              </button>
            ))}
          </div>

          <Button size="xl" onClick={startCall} className="w-full">
            <Phone className="w-5 h-5" />
            {t('fakeCall.start')}
          </Button>
        </div>
      )}

      {callState === 'countdown' && (
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mb-6 animate-breathe">
            <CallerIcon className="w-12 h-12 text-primary" />
          </div>
          <p className="text-muted-foreground mb-2">Call coming in...</p>
          <span className="text-6xl font-bold text-primary">{countdown}</span>
          <Button variant="outline" onClick={endCall} className="mt-8">
            {t('fakeCall.cancel')}
          </Button>
        </div>
      )}

      {callState === 'ringing' && (
        <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-primary/20 to-background">
          <div className="w-32 h-32 rounded-full bg-primary/30 flex items-center justify-center mb-6 animate-pulse">
            <CallerIcon className="w-16 h-16 text-primary" />
          </div>
          <h2 className="text-3xl font-bold mb-2">{callerDetails[caller].name}</h2>
          <p className="text-muted-foreground mb-12">Incoming call...</p>
          
          <div className="flex gap-8">
            <button
              onClick={endCall}
              className="w-16 h-16 rounded-full bg-destructive flex items-center justify-center shadow-elevated"
            >
              <PhoneOff className="w-8 h-8 text-destructive-foreground" />
            </button>
            <button
              onClick={answerCall}
              className="w-16 h-16 rounded-full bg-success flex items-center justify-center shadow-elevated animate-pulse"
            >
              <Phone className="w-8 h-8 text-success-foreground" />
            </button>
          </div>
        </div>
      )}

      {callState === 'active' && (
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="w-24 h-24 rounded-full bg-success/20 flex items-center justify-center mb-6">
            <CallerIcon className="w-12 h-12 text-success" />
          </div>
          <h2 className="text-2xl font-bold mb-1">{callerDetails[caller].name}</h2>
          <p className="text-success font-medium mb-8">{formatDuration(callDuration)}</p>
          
          <button
            onClick={endCall}
            className="w-20 h-20 rounded-full bg-destructive flex items-center justify-center shadow-elevated"
          >
            <PhoneOff className="w-10 h-10 text-destructive-foreground" />
          </button>
        </div>
      )}
    </div>
  );
}
