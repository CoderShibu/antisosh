import React, { useState } from 'react';
import { MessageCircle, ArrowRight, ArrowLeft, Check, X, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/contexts/AppContext';
import { cn } from '@/lib/utils';

interface SmallTalk101Props {
  isOpen: boolean;
  onClose: () => void;
}

type FlowStep = 'start' | 'respond' | 'exit';

const flowContent = {
  start: {
    title: 'Start the conversation',
    tips: [
      'Make eye contact briefly, then look away',
      'A simple "Hi" or nod is enough',
      'Comment on something shared (food, music, venue)',
    ],
    examples: [
      '"The music is nice, right?"',
      '"Great venue."',
      '"Hi, I am [name]."',
    ],
    warning: 'Avoid personal questions right away.',
  },
  respond: {
    title: 'Keep it going (briefly)',
    tips: [
      'Ask open-ended but simple questions',
      'Mirror their energy level',
      'It is okay to have silences',
    ],
    examples: [
      '"How do you know the host?"',
      '"First time here?"',
      '"What brings you here?"',
    ],
    warning: 'You do not need to fill every silence.',
  },
  exit: {
    title: 'Exit gracefully',
    tips: [
      'Give a simple reason (real or polite)',
      'Do not over-explain',
      'A smile helps soften any exit',
    ],
    examples: [
      '"Nice meeting you. I will grab a drink."',
      '"I should find my friend."',
      '"Excuse me for a moment."',
    ],
    warning: 'You do not need to overexplain.',
  },
};

const steps: FlowStep[] = ['start', 'respond', 'exit'];

export function SmallTalk101({ isOpen, onClose }: SmallTalk101Props) {
  const { t } = useApp();
  const [currentStep, setCurrentStep] = useState<FlowStep>('start');
  const [practiceMode, setPracticeMode] = useState(false);

  const currentIndex = steps.indexOf(currentStep);
  const content = flowContent[currentStep];

  const goNext = () => {
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1]);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-foreground/20 backdrop-blur-sm">
      <div className="w-full max-w-md bg-card rounded-t-3xl sm:rounded-3xl shadow-elevated slide-up max-h-[90vh] overflow-hidden">
        <div className="gradient-cool p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold font-display">Small Talk 101</h2>
            <button onClick={onClose} className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            {steps.map((step, i) => (
              <React.Fragment key={step}>
                <button
                  onClick={() => setCurrentStep(step)}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
                    currentStep === step ? 'bg-white text-primary' : 'bg-white/20 hover:bg-white/30'
                  )}
                >
                  {step.charAt(0).toUpperCase() + step.slice(1)}
                </button>
                {i < steps.length - 1 && <div className="w-4 h-0.5 bg-white/30" />}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <h3 className="text-xl font-bold mb-4 gradient-text">{content.title}</h3>
          <div className="space-y-3 mb-6">
            {content.tips.map((tip, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-success/10 border border-success/20">
                <Check className="w-5 h-5 text-success shrink-0 mt-0.5" />
                <span className="text-sm">{tip}</span>
              </div>
            ))}
          </div>
          <div className="mb-6">
            <p className="text-sm font-medium text-muted-foreground mb-3">Try saying:</p>
            <div className="space-y-2">
              {content.examples.map((example, i) => (
                <div key={i} className="p-4 rounded-xl border bg-muted/50 border-border hover:border-primary/30 transition-all">
                  <MessageCircle className="w-4 h-4 text-primary inline mr-2" />
                  <span className="font-medium">{example}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-xl bg-warning/10 border border-warning/30">
            <AlertCircle className="w-5 h-5 text-warning shrink-0" />
            <span className="text-sm">{content.warning}</span>
          </div>
        </div>

        <div className="p-4 border-t border-border flex gap-3">
          <Button variant="outline" onClick={goPrev} disabled={currentIndex === 0} className="flex-1">
            <ArrowLeft className="w-4 h-4" /> Back
          </Button>
          {currentIndex < steps.length - 1 ? (
            <Button onClick={goNext} className="flex-1">Next <ArrowRight className="w-4 h-4" /></Button>
          ) : (
            <Button variant="success" onClick={onClose} className="flex-1"><Check className="w-4 h-4" /> Done</Button>
          )}
        </div>
      </div>
    </div>
  );
}
