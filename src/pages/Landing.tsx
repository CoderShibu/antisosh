import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Moon, Sun, Globe, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/contexts/AppContext';

export default function Landing() {
  const navigate = useNavigate();
  const { t, theme, toggleTheme, language, setLanguage } = useApp();

  return (
    <div className="min-h-screen flex flex-col overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/20 blur-3xl animate-float" />
        <div className="absolute top-1/3 -left-20 w-72 h-72 rounded-full bg-accent/20 blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-20 right-10 w-64 h-64 rounded-full bg-success/20 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between p-4">
        <div className="flex gap-2">
          <button
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            className="p-2.5 rounded-xl glass border border-border/50 hover:shadow-soft transition-all"
            aria-label={language === 'en' ? t('landing.switchHindi') : t('landing.switchEnglish')}
          >
            <Globe className="w-5 h-5" />
          </button>
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl glass border border-border/50 hover:shadow-soft transition-all"
            aria-label={theme === 'light' ? t('landing.darkMode') : t('landing.lightMode')}
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pb-24">
        <div className="text-center max-w-md mx-auto fade-in">
          {/* Logo/Name */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-4">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Your social escape companion</span>
            </div>
            <h1 className="text-6xl font-bold font-display mb-3 tracking-tight gradient-text">
              {t('app.name')}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t('app.tagline')}
            </p>
          </div>

          {/* Breathing Circle with gradient rings */}
          <div className="relative w-48 h-48 mx-auto mb-12">
            <div className="absolute inset-0 rounded-full gradient-primary opacity-20 animate-breathe" />
            <div className="absolute inset-4 rounded-full gradient-cool opacity-30 animate-breathe" style={{ animationDelay: '0.5s' }} />
            <div className="absolute inset-8 rounded-full gradient-ocean opacity-40 animate-breathe" style={{ animationDelay: '1s' }} />
            <div className="absolute inset-12 rounded-full gradient-success opacity-50 animate-breathe" style={{ animationDelay: '1.5s' }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-4xl">🛡️</span>
            </div>
          </div>

          {/* Microcopy */}
          <div className="space-y-2 mb-12">
            <p className="text-muted-foreground">{t('landing.microcopy1')}</p>
            <p className="text-muted-foreground">{t('landing.microcopy2')}</p>
          </div>

          {/* Actions */}
          <div className="space-y-4">
            <Button
              size="xl"
              onClick={() => navigate('/dashboard')}
              className="w-full shadow-glow"
            >
              {t('landing.atEvent')}
            </Button>
            <Button
              variant="calm"
              size="lg"
              onClick={() => navigate('/dashboard')}
              className="w-full"
            >
              {t('landing.explore')}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
