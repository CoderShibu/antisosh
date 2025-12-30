import React from 'react';
import { Home, Wrench, Battery, DoorOpen, Gamepad2 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';
import { cn } from '@/lib/utils';

export function BottomNav() {
  const { t } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: t('nav.home'), path: '/' },
    { icon: Wrench, label: t('nav.tools'), path: '/dashboard' },
    { icon: Battery, label: t('nav.battery'), path: '/battery' },
    { icon: Gamepad2, label: 'Game', path: '/escape-game' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 glass border-t border-border/50 safe-area-inset-bottom">
      <div className="flex items-center justify-around h-18 max-w-lg mx-auto px-4 py-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                'flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-300',
                isActive 
                  ? 'text-primary' 
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <div className={cn(
                'p-2 rounded-xl transition-all',
                isActive && 'gradient-primary shadow-glow'
              )}>
                <item.icon className={cn(
                  'w-5 h-5 transition-transform',
                  isActive ? 'scale-110 text-white' : ''
                )} />
              </div>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
