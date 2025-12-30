import React, { useState } from 'react';
import { Phone, AlertTriangle, DoorOpen, MessageCircle, Battery, BookOpen, Shield, Gamepad2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';
import { ToolCard } from '@/components/ToolCard';
import { EmergencyButton } from '@/components/EmergencyButton';
import { BottomNav } from '@/components/BottomNav';
import { FakeCallScreen } from '@/components/FakeCallScreen';
import { CreepAlertModal } from '@/components/CreepAlertModal';
import { ConversationHelper } from '@/components/ConversationHelper';
import { SmallTalk101 } from '@/components/SmallTalk101';
import { SafetyVideos } from '@/components/SafetyVideos';

export default function Dashboard() {
  const { t } = useApp();
  const navigate = useNavigate();
  
  const [showFakeCall, setShowFakeCall] = useState(false);
  const [showCreepAlert, setShowCreepAlert] = useState(false);
  const [showConversation, setShowConversation] = useState(false);
  const [showSmallTalk, setShowSmallTalk] = useState(false);
  const [showSafety, setShowSafety] = useState(false);

  const handleEmergency = () => {
    setShowCreepAlert(true);
  };

  return (
    <div className="min-h-screen pb-32">
      {/* Animated background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-40 -left-20 w-48 h-48 rounded-full bg-accent/10 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 gradient-primary p-6 pt-8 text-white rounded-b-3xl">
        <p className="text-white/70 text-sm font-medium mb-1">{t('app.name')}</p>
        <h1 className="text-2xl font-bold font-display">{t('dashboard.status')}</h1>
      </header>

      {/* Tools Grid */}
      <main className="relative z-10 px-6 py-6 space-y-4">
        <ToolCard
          icon={Phone}
          title={t('dashboard.fakeCall')}
          description={t('fakeCall.microcopy')}
          onClick={() => setShowFakeCall(true)}
          variant="ocean"
        />
        
        <ToolCard
          icon={AlertTriangle}
          title={t('dashboard.creepAlert')}
          onClick={() => setShowCreepAlert(true)}
          variant="warning"
        />

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => navigate('/exit')}
            className="p-4 rounded-2xl glass border border-border/50 hover:shadow-card transition-all group"
          >
            <div className="w-12 h-12 rounded-xl gradient-success flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <DoorOpen className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-sm">{t('dashboard.safeExit')}</h3>
          </button>
          
          <button
            onClick={() => navigate('/battery')}
            className="p-4 rounded-2xl glass border border-border/50 hover:shadow-card transition-all group"
          >
            <div className="w-12 h-12 rounded-xl gradient-warm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Battery className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-sm">{t('dashboard.socialBattery')}</h3>
          </button>
        </div>
        
        <ToolCard
          icon={MessageCircle}
          title={t('dashboard.helpTalk')}
          description="Get conversation starters"
          onClick={() => setShowConversation(true)}
        />

        <ToolCard
          icon={BookOpen}
          title="Small Talk 101"
          description="Learn the basics step by step"
          onClick={() => setShowSmallTalk(true)}
          variant="ocean"
        />

        <ToolCard
          icon={Shield}
          title="Self-Defence & Safety"
          description="Stay safe in tricky situations"
          onClick={() => setShowSafety(true)}
          variant="sunset"
        />

        <ToolCard
          icon={Gamepad2}
          title="Escape the Party"
          description="Practice leaving gracefully"
          onClick={() => navigate('/escape-game')}
          variant="success"
        />
      </main>

      {/* Emergency Button */}
      <EmergencyButton onClick={handleEmergency} />

      {/* Bottom Navigation */}
      <BottomNav />

      {/* Modals */}
      <FakeCallScreen isOpen={showFakeCall} onClose={() => setShowFakeCall(false)} />
      <CreepAlertModal isOpen={showCreepAlert} onClose={() => setShowCreepAlert(false)} />
      <ConversationHelper isOpen={showConversation} onClose={() => setShowConversation(false)} />
      <SmallTalk101 isOpen={showSmallTalk} onClose={() => setShowSmallTalk(false)} />
      <SafetyVideos isOpen={showSafety} onClose={() => setShowSafety(false)} />
    </div>
  );
}
