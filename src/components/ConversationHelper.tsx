import React, { useState } from 'react';
import { MessageCircle, RefreshCw, Bookmark, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/contexts/AppContext';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

interface ConversationHelperProps {
  isOpen: boolean;
  onClose: () => void;
}

type Context = 'college' | 'party' | 'wedding' | 'work';
type Personality = 'safe' | 'casual' | 'exit';

const starters: Record<Context, Record<Personality, string[]>> = {
  college: {
    safe: [
      "What's your major?",
      "How do you know the host?",
      "Have you been to this venue before?",
    ],
    casual: [
      "This music is interesting, right?",
      "The food here is pretty good.",
      "Do you know when this ends?",
    ],
    exit: [
      "I think I need some air.",
      "I should check my phone.",
      "I'll be right back.",
    ],
  },
  party: {
    safe: [
      "How do you know everyone here?",
      "Have you been here before?",
      "Great playlist, isn't it?",
    ],
    casual: [
      "This place has a nice vibe.",
      "Have you tried the drinks?",
      "I like the decorations.",
    ],
    exit: [
      "I might step out for a bit.",
      "I need to make a call.",
      "Getting some fresh air.",
    ],
  },
  wedding: {
    safe: [
      "How do you know the couple?",
      "Beautiful ceremony, wasn't it?",
      "The venue is lovely.",
    ],
    casual: [
      "The food looks amazing.",
      "Love the decorations.",
      "Great choice of music.",
    ],
    exit: [
      "I need to check on something.",
      "Be right back.",
      "I should call my ride.",
    ],
  },
  work: {
    safe: [
      "Which team are you on?",
      "How long have you been here?",
      "What do you think of the event?",
    ],
    casual: [
      "The catering is nice.",
      "Good turnout today.",
      "Networking events, right?",
    ],
    exit: [
      "I have an early meeting.",
      "I should check my emails.",
      "I need to prepare for tomorrow.",
    ],
  },
};

export function ConversationHelper({ isOpen, onClose }: ConversationHelperProps) {
  const { t } = useApp();
  const [context, setContext] = useState<Context>('party');
  const [personality, setPersonality] = useState<Personality>('safe');
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentStarters = starters[context][personality];
  const currentStarter = currentStarters[currentIndex % currentStarters.length];

  const showAnother = () => {
    setCurrentIndex((prev) => prev + 1);
  };

  const saveForLater = () => {
    toast({
      title: 'Saved!',
      description: 'Conversation starter saved for later.',
    });
  };

  if (!isOpen) return null;

  const contexts: Context[] = ['college', 'party', 'wedding', 'work'];
  const personalities: Personality[] = ['safe', 'casual', 'exit'];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-foreground/20 backdrop-blur-sm">
      <div className="w-full max-w-md bg-card rounded-t-3xl sm:rounded-3xl p-6 shadow-elevated slide-up max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">{t('conversation.title')}</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Context Tabs */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {contexts.map((ctx) => (
            <button
              key={ctx}
              onClick={() => { setContext(ctx); setCurrentIndex(0); }}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all',
                context === ctx
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              )}
            >
              {t(`conversation.${ctx}`)}
            </button>
          ))}
        </div>

        {/* Personality Filters */}
        <div className="flex gap-2 mb-6">
          {personalities.map((p) => (
            <button
              key={p}
              onClick={() => { setPersonality(p); setCurrentIndex(0); }}
              className={cn(
                'flex-1 py-2 rounded-xl text-sm font-medium transition-all',
                personality === p
                  ? p === 'exit'
                    ? 'bg-warning/20 text-warning border border-warning/30'
                    : 'bg-secondary text-secondary-foreground border border-primary/30'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80 border border-transparent'
              )}
            >
              {t(`conversation.${p}`)}
            </button>
          ))}
        </div>

        {/* Current Starter */}
        <div className="bg-muted/50 rounded-2xl p-6 mb-6">
          <MessageCircle className="w-8 h-8 text-primary mb-4" />
          <p className="text-xl font-medium text-foreground leading-relaxed">
            "{currentStarter}"
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            size="lg"
            onClick={showAnother}
            className="flex-1"
          >
            <RefreshCw className="w-4 h-4" />
            {t('conversation.another')}
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={saveForLater}
            className="flex-1"
          >
            <Bookmark className="w-4 h-4" />
            {t('conversation.save')}
          </Button>
        </div>
      </div>
    </div>
  );
}
