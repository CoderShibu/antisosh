import React, { useState, useEffect, useCallback } from 'react';
import { Gamepad2, Trophy, Heart, Clock, ArrowRight, RotateCcw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/contexts/AppContext';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '@/components/BottomNav';
import { cn } from '@/lib/utils';

type GameState = 'intro' | 'playing' | 'paused' | 'complete';

interface Scenario {
  id: number;
  situation: string;
  options: { text: string; score: number; feedback: string }[];
}

const scenarios: Scenario[] = [
  {
    id: 1,
    situation: "Someone asks why you're leaving so early.",
    options: [
      { text: '"I have an early morning."', score: 10, feedback: 'Perfect! Simple and needs no explanation.' },
      { text: '"I\'m not feeling great."', score: 8, feedback: 'Good! Your health comes first.' },
      { text: 'Give a long excuse about work...', score: 3, feedback: 'Over-explaining can make things awkward.' },
    ],
  },
  {
    id: 2,
    situation: "You're stuck in a boring conversation.",
    options: [
      { text: '"Excuse me, I need to grab a drink."', score: 10, feedback: 'Classic exit! Works every time.' },
      { text: 'Check your phone and say you need to take a call.', score: 8, feedback: 'Smart use of your phone as an escape tool.' },
      { text: 'Stay and suffer in silence.', score: 1, feedback: 'Your comfort matters. It\'s okay to leave!' },
    ],
  },
  {
    id: 3,
    situation: "Someone wants to take a group photo.",
    options: [
      { text: '"I\'ll take the photo for you!"', score: 10, feedback: 'Brilliant! Helpful and avoids being in the photo.' },
      { text: '"I\'ll pass, but you all look great!"', score: 9, feedback: 'Setting boundaries politely. Well done!' },
      { text: 'Awkwardly join and hate every second.', score: 2, feedback: 'Next time, remember it\'s okay to say no.' },
    ],
  },
  {
    id: 4,
    situation: "The host asks if you can stay longer.",
    options: [
      { text: '"I wish I could! Next time for sure."', score: 10, feedback: 'Gracious and leaves the door open.' },
      { text: '"I really need to head out, but thank you!"', score: 9, feedback: 'Clear and appreciative.' },
      { text: 'Stay even though you\'re exhausted.', score: 1, feedback: 'Your needs matter. It\'s okay to leave.' },
    ],
  },
  {
    id: 5,
    situation: "Your social battery is at 5%.",
    options: [
      { text: 'Find a quiet corner for 5 minutes alone.', score: 10, feedback: 'Self-care! Recharge and reassess.' },
      { text: 'Say goodbye and leave immediately.', score: 9, feedback: 'Knowing your limits is wisdom.' },
      { text: 'Push through and regret it later.', score: 1, feedback: 'Listen to your body next time.' },
    ],
  },
];

export default function EscapeGame() {
  const { t } = useApp();
  const navigate = useNavigate();
  const [gameState, setGameState] = useState<GameState>('intro');
  const [currentScenario, setCurrentScenario] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);

  const handleTimeout = useCallback(() => {
    setLives(prevLives => {
      const newLives = prevLives - 1;
      setShowFeedback(true);
      setSelectedOption(-1);
      if (newLives <= 1) {
        setTimeout(() => setGameState('complete'), 2000);
      }
      return newLives;
    });
  }, []);

  useEffect(() => {
    if (gameState === 'playing' && !showFeedback && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showFeedback) {
      handleTimeout();
    }
  }, [gameState, timeLeft, showFeedback, handleTimeout]);

  const startGame = () => {
    setGameState('playing');
    setCurrentScenario(0);
    setScore(0);
    setLives(3);
    setTimeLeft(15);
  };

  const selectOption = (index: number) => {
    if (showFeedback) return;
    
    const option = scenarios[currentScenario].options[index];
    setSelectedOption(index);
    setScore(score + option.score);
    setShowFeedback(true);

    if (option.score < 5) {
      setLives(lives - 1);
    }
  };

  const nextScenario = () => {
    if (currentScenario < scenarios.length - 1 && lives > 0) {
      setCurrentScenario(currentScenario + 1);
      setSelectedOption(null);
      setShowFeedback(false);
      setTimeLeft(15);
    } else {
      setGameState('complete');
    }
  };

  const scenario = scenarios[currentScenario];
  const maxScore = scenarios.length * 10;
  const percentage = Math.round((score / maxScore) * 100);

  return (
    <div className="min-h-screen pb-32">
      {/* Header */}
      <header className="gradient-primary p-6 pt-8 text-white">
        <div className="flex items-center gap-3 mb-2">
          <Gamepad2 className="w-6 h-6" />
          <h1 className="text-2xl font-bold font-display">Escape the Party</h1>
        </div>
        <p className="text-white/80 text-sm">Practice leaving gracefully</p>
      </header>

      <main className="px-6 py-6">
        {gameState === 'intro' && (
          <div className="text-center py-8 fade-in">
            <div className="w-24 h-24 rounded-full gradient-sunset flex items-center justify-center mx-auto mb-6 float">
              <Gamepad2 className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Ready to escape?</h2>
            <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
              Navigate tricky social situations and learn that leaving early is self-care, not rudeness.
            </p>
            <div className="space-y-4">
              <Button size="xl" onClick={startGame} className="w-full">
                Start Game
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="outline" onClick={() => navigate('/dashboard')} className="w-full">
                <Home className="w-5 h-5" />
                Back to tools
              </Button>
            </div>
          </div>
        )}

        {gameState === 'playing' && (
          <div className="fade-in">
            {/* Status Bar */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(3)].map((_, i) => (
                    <Heart
                      key={i}
                      className={cn(
                        'w-6 h-6 transition-all',
                        i < lives ? 'text-emergency fill-emergency' : 'text-muted'
                      )}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-warning" />
                  <span className="font-bold">{score}</span>
                </div>
              </div>
              <div className={cn(
                'flex items-center gap-2 px-3 py-1.5 rounded-full',
                timeLeft <= 5 ? 'bg-emergency/20 text-emergency' : 'bg-muted'
              )}>
                <Clock className="w-4 h-4" />
                <span className="font-bold">{timeLeft}s</span>
              </div>
            </div>

            {/* Progress */}
            <div className="h-2 bg-muted rounded-full mb-6 overflow-hidden">
              <div
                className="h-full gradient-primary transition-all duration-500"
                style={{ width: `${((currentScenario + 1) / scenarios.length) * 100}%` }}
              />
            </div>

            {/* Scenario */}
            <div className="glass rounded-2xl p-6 mb-6 border border-border/50">
              <p className="text-sm text-muted-foreground mb-2">
                Scenario {currentScenario + 1} of {scenarios.length}
              </p>
              <h3 className="text-xl font-bold">{scenario.situation}</h3>
            </div>

            {/* Options */}
            <div className="space-y-3 mb-6">
              {scenario.options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => selectOption(i)}
                  disabled={showFeedback}
                  className={cn(
                    'w-full p-4 rounded-xl border-2 text-left transition-all',
                    showFeedback && selectedOption === i
                      ? option.score >= 8
                        ? 'border-success bg-success/10'
                        : option.score >= 5
                        ? 'border-warning bg-warning/10'
                        : 'border-emergency bg-emergency/10'
                      : showFeedback
                      ? 'opacity-50'
                      : 'border-border hover:border-primary/50 hover:bg-primary/5'
                  )}
                >
                  <span className="font-medium">{option.text}</span>
                  {showFeedback && selectedOption === i && (
                    <p className="text-sm mt-2 text-muted-foreground">
                      {option.feedback}
                    </p>
                  )}
                </button>
              ))}
            </div>

            {showFeedback && (
              <Button onClick={nextScenario} className="w-full">
                {currentScenario < scenarios.length - 1 && lives > 0
                  ? 'Next Scenario'
                  : 'See Results'}
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        )}

        {gameState === 'complete' && (
          <div className="text-center py-8 fade-in">
            <div className={cn(
              'w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6',
              percentage >= 70 ? 'gradient-success' : percentage >= 40 ? 'gradient-warm' : 'gradient-sunset'
            )}>
              <Trophy className="w-12 h-12 text-white" />
            </div>
            
            <h2 className="text-3xl font-bold mb-2">{score} points</h2>
            <p className="text-muted-foreground mb-6">{percentage}% escape mastery</p>

            <div className="glass rounded-2xl p-6 mb-8 text-left border border-border/50">
              <h3 className="font-bold mb-3 gradient-text">Remember:</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Leaving early is not rude.</li>
                <li>• You respected your limits.</li>
                <li>• Your comfort matters.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <Button onClick={startGame} className="w-full">
                <RotateCcw className="w-5 h-5" />
                Play Again
              </Button>
              <Button variant="outline" onClick={() => navigate('/dashboard')} className="w-full">
                <Home className="w-5 h-5" />
                Back to tools
              </Button>
            </div>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
