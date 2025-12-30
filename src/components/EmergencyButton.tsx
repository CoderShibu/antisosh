import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/contexts/AppContext';

interface EmergencyButtonProps {
  onClick: () => void;
}

export function EmergencyButton({ onClick }: EmergencyButtonProps) {
  const { t } = useApp();
  
  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50">
      <Button
        variant="emergency"
        size="xl"
        onClick={onClick}
        className="shadow-glow"
      >
        <AlertCircle className="w-5 h-5" />
        {t('dashboard.needHelp')}
      </Button>
    </div>
  );
}
