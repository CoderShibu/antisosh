import React, { useState } from 'react';
import { AlertTriangle, Shield, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/contexts/AppContext';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

interface CreepAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AlertLevel = 1 | 2 | 3;

export function CreepAlertModal({ isOpen, onClose }: CreepAlertModalProps) {
  const { t } = useApp();
  const [selectedLevel, setSelectedLevel] = useState<AlertLevel>(1);
  const [isSent, setIsSent] = useState(false);

  const levels: { level: AlertLevel; key: string; variant: 'warning' | 'destructive' | 'emergency' }[] = [
    { level: 1, key: 'creepAlert.level1', variant: 'warning' },
    { level: 2, key: 'creepAlert.level2', variant: 'destructive' },
    { level: 3, key: 'creepAlert.level3', variant: 'emergency' },
  ];

  const sendAlert = () => {
    setIsSent(true);
    // Vibrate pattern based on level
    if (navigator.vibrate) {
      navigator.vibrate(selectedLevel === 3 ? [300, 100, 300, 100, 300] : [200, 100, 200]);
    }
    toast({
      title: t('success'),
      description: t('creepAlert.notification'),
    });
  };

  const markSafe = () => {
    setIsSent(false);
    setSelectedLevel(1);
    onClose();
    toast({
      title: t('success'),
      description: "You're safe now.",
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-foreground/20 backdrop-blur-sm">
      <div className="w-full max-w-md bg-card rounded-t-3xl sm:rounded-3xl p-6 shadow-elevated slide-up">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">{t('creepAlert.title')}</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isSent ? (
          <>
            <div className="space-y-3 mb-6">
              {levels.map(({ level, key, variant }) => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={cn(
                    'w-full p-4 rounded-xl border-2 transition-all duration-300',
                    'flex items-center gap-3 text-left',
                    selectedLevel === level
                      ? variant === 'emergency'
                        ? 'border-emergency bg-emergency/10'
                        : variant === 'destructive'
                        ? 'border-destructive bg-destructive/10'
                        : 'border-warning bg-warning/10'
                      : 'border-border hover:border-muted-foreground/30'
                  )}
                >
                  <AlertTriangle className={cn(
                    'w-5 h-5',
                    variant === 'emergency' ? 'text-emergency' :
                    variant === 'destructive' ? 'text-destructive' : 'text-warning'
                  )} />
                  <span className="font-medium">{t(key)}</span>
                </button>
              ))}
            </div>

            <Button
              size="lg"
              variant={selectedLevel === 3 ? 'emergency' : 'default'}
              onClick={sendAlert}
              className="w-full"
            >
              {t('creepAlert.send')}
            </Button>
          </>
        ) : (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-success" />
            </div>
            <p className="text-lg font-medium mb-2">Alert Sent</p>
            <p className="text-muted-foreground mb-6">{t('creepAlert.notification')}</p>
            <Button variant="success" size="lg" onClick={markSafe} className="w-full">
              {t('creepAlert.safe')}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
