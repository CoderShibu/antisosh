import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'hi';
type Theme = 'light' | 'dark';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Landing
    'app.name': 'ANTISOSH',
    'app.tagline': 'Helping you survive social events.',
    'landing.microcopy1': "You don't need to be social to be okay.",
    'landing.microcopy2': 'Leave anytime. No pressure.',
    'landing.atEvent': "I'm at an event",
    'landing.explore': 'Explore tools',
    'landing.switchHindi': 'Switch to Hindi',
    'landing.switchEnglish': 'Switch to English',
    'landing.darkMode': 'Dark mode',
    'landing.lightMode': 'Light mode',
    
    // Loading & States
    'loading': 'Taking a breath…',
    'error': "It's okay. Try again when ready.",
    'success': "Done. You're safe.",
    
    // Dashboard
    'dashboard.status': "You're not alone here.",
    'dashboard.fakeCall': 'Fake a call',
    'dashboard.creepAlert': 'Send creep alert',
    'dashboard.safeExit': 'Find a safe exit',
    'dashboard.helpTalk': 'Help me talk',
    'dashboard.socialBattery': 'Check my social battery',
    'dashboard.needHelp': 'I need help',
    
    // Fake Call
    'fakeCall.title': 'Fake an incoming call',
    'fakeCall.friend': 'Friend',
    'fakeCall.parent': 'Parent',
    'fakeCall.work': 'Work',
    'fakeCall.emergency': 'Emergency',
    'fakeCall.5sec': 'Call in 5 seconds',
    'fakeCall.10sec': 'Call in 10 seconds',
    'fakeCall.30sec': 'Call in 30 seconds',
    'fakeCall.start': 'Start fake call',
    'fakeCall.cancel': 'Cancel',
    'fakeCall.changeCaller': 'Change caller',
    'fakeCall.swipe': 'Swipe to answer',
    'fakeCall.decline': 'Decline',
    'fakeCall.urgent': 'Make it urgent',
    'fakeCall.microcopy': 'Use this whenever you need an exit.',
    
    // Creep Alert
    'creepAlert.title': 'Send a safety alert',
    'creepAlert.level1': '⚠️ Something feels off',
    'creepAlert.level2': '🚨 Avoid this person',
    'creepAlert.level3': '🆘 I need help now',
    'creepAlert.send': 'Send alert',
    'creepAlert.safe': "I'm safe now",
    'creepAlert.notification': 'Someone nearby may need space. Stay aware.',
    
    // Conversation
    'conversation.title': 'Conversation help',
    'conversation.college': 'College',
    'conversation.party': 'Party',
    'conversation.wedding': 'Wedding',
    'conversation.work': 'Work event',
    'conversation.safe': 'Safe',
    'conversation.casual': 'Casual',
    'conversation.exit': 'Exit-friendly',
    'conversation.another': 'Show another',
    'conversation.save': 'Save for later',
    
    // Social Battery
    'battery.title': 'Your social battery',
    'battery.setLimit': 'Set my limit',
    'battery.break': 'I need a break',
    'battery.done': "I'm done for today",
    'battery.notification': "You've done enough. Leaving is okay.",
    
    // Safe Exit
    'exit.title': 'Find a quiet exit',
    'exit.guide': 'Guide me out',
    'exit.avoid': 'Avoid crowds',
    'exit.cancel': 'Cancel navigation',
    'exit.complete': 'You made it out.',
    
    // Navigation
    'nav.home': 'Home',
    'nav.tools': 'Tools',
    'nav.battery': 'Battery',
    'nav.exit': 'Exit',
  },
  hi: {
    // Landing
    'app.name': 'ANTISOSH',
    'app.tagline': 'सामाजिक कार्यक्रमों में आपकी मदद।',
    'landing.microcopy1': 'सामाजिक होना जरूरी नहीं।',
    'landing.microcopy2': 'कभी भी जा सकते हो। कोई दबाव नहीं।',
    'landing.atEvent': 'मैं किसी इवेंट में हूं',
    'landing.explore': 'टूल्स देखें',
    'landing.switchHindi': 'हिंदी में बदलें',
    'landing.switchEnglish': 'अंग्रेजी में बदलें',
    'landing.darkMode': 'डार्क मोड',
    'landing.lightMode': 'लाइट मोड',
    
    // Loading & States
    'loading': 'एक सांस ले रहे हैं…',
    'error': 'कोई बात नहीं। तैयार होने पर फिर कोशिश करें।',
    'success': 'हो गया। आप सुरक्षित हैं।',
    
    // Dashboard
    'dashboard.status': 'आप यहां अकेले नहीं हैं।',
    'dashboard.fakeCall': 'फेक कॉल करें',
    'dashboard.creepAlert': 'सेफ्टी अलर्ट भेजें',
    'dashboard.safeExit': 'सुरक्षित निकास खोजें',
    'dashboard.helpTalk': 'बात करने में मदद',
    'dashboard.socialBattery': 'सोशल बैटरी चेक करें',
    'dashboard.needHelp': 'मुझे मदद चाहिए',
    
    // Fake Call
    'fakeCall.title': 'फेक इनकमिंग कॉल',
    'fakeCall.friend': 'दोस्त',
    'fakeCall.parent': 'माता-पिता',
    'fakeCall.work': 'ऑफिस',
    'fakeCall.emergency': 'इमरजेंसी',
    'fakeCall.5sec': '5 सेकंड में कॉल',
    'fakeCall.10sec': '10 सेकंड में कॉल',
    'fakeCall.30sec': '30 सेकंड में कॉल',
    'fakeCall.start': 'फेक कॉल शुरू करें',
    'fakeCall.cancel': 'रद्द करें',
    'fakeCall.changeCaller': 'कॉलर बदलें',
    'fakeCall.swipe': 'उत्तर देने के लिए स्वाइप करें',
    'fakeCall.decline': 'अस्वीकार करें',
    'fakeCall.urgent': 'अर्जेंट बनाएं',
    'fakeCall.microcopy': 'जब भी निकलना हो इसका उपयोग करें।',
    
    // Creep Alert
    'creepAlert.title': 'सेफ्टी अलर्ट भेजें',
    'creepAlert.level1': '⚠️ कुछ सही नहीं लग रहा',
    'creepAlert.level2': '🚨 इस व्यक्ति से बचें',
    'creepAlert.level3': '🆘 मुझे अभी मदद चाहिए',
    'creepAlert.send': 'अलर्ट भेजें',
    'creepAlert.safe': 'मैं अब सुरक्षित हूं',
    'creepAlert.notification': 'पास में किसी को जगह चाहिए। सावधान रहें।',
    
    // Conversation
    'conversation.title': 'बातचीत में मदद',
    'conversation.college': 'कॉलेज',
    'conversation.party': 'पार्टी',
    'conversation.wedding': 'शादी',
    'conversation.work': 'ऑफिस इवेंट',
    'conversation.safe': 'सुरक्षित',
    'conversation.casual': 'कैजुअल',
    'conversation.exit': 'निकलने वाले',
    'conversation.another': 'और दिखाएं',
    'conversation.save': 'बाद के लिए सेव करें',
    
    // Social Battery
    'battery.title': 'आपकी सोशल बैटरी',
    'battery.setLimit': 'लिमिट सेट करें',
    'battery.break': 'मुझे ब्रेक चाहिए',
    'battery.done': 'आज के लिए बस',
    'battery.notification': 'काफी हो गया। जाना ठीक है।',
    
    // Safe Exit
    'exit.title': 'शांत निकास खोजें',
    'exit.guide': 'बाहर ले जाएं',
    'exit.avoid': 'भीड़ से बचें',
    'exit.cancel': 'नेविगेशन रद्द करें',
    'exit.complete': 'आप बाहर आ गए।',
    
    // Navigation
    'nav.home': 'होम',
    'nav.tools': 'टूल्स',
    'nav.battery': 'बैटरी',
    'nav.exit': 'निकास',
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('antisosh-theme') as Theme;
    const savedLang = localStorage.getItem('antisosh-lang') as Language;
    
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      // Apply dark theme by default on initial load
      document.documentElement.classList.add('dark');
    }
    if (savedLang) setLanguage(savedLang);
  }, []);

  useEffect(() => {
    localStorage.setItem('antisosh-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('antisosh-lang', language);
  }, [language]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <AppContext.Provider value={{ language, setLanguage, theme, setTheme, toggleTheme, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
