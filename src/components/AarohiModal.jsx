import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  AlertTriangle, 
  Languages, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

export default function AarohiModal({ isOpen, onClose }) {
  const [lang, setLang] = useState('en'); // 'en' | 'hi'
  const [messages, setMessages] = useState([
    {
      sender: 'aarohi',
      text: lang === 'en' 
        ? "Namaste! I'm Aarohi, your AI Health Coach from Curanex. How can I help you today? You can ask about symptoms, diet, sleep, or preparing for your doctor visit."
        : "नमस्ते! मैं आरोही हूँ, क्युरैनेक्स (Curanex) से आपकी AI हेल्थ कोच। आज मैं आपकी क्या मदद कर सकती हूँ? आप मुझसे लक्षणों, आहार, नींद या डॉक्टर से मिलने की तैयारी के बारे में पूछ सकते हैं।"
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  if (!isOpen) return null;

  const quickPromptsEn = [
    "What should I ask my doctor for frequent knee pain?",
    "Tips for managing blood sugar before an OPD test",
    "How does Curanex live OPD tracking work?",
    "Healthy breakfast suggestions for high blood pressure"
  ];

  const quickPromptsHi = [
    "घुटने के दर्द के लिए डॉक्टर से क्या पूछना चाहिए?",
    "OPD टेस्ट से पहले ब्लड शुगर नियंत्रित करने के टिप्स",
    "क्युरैनेक्स लाइव ओपीडी ट्रैकिंग कैसे काम करती है?",
    "हाई ब्लड प्रेशर के लिए स्वस्थ नाश्ते के सुझाव"
  ];

  const prompts = lang === 'en' ? quickPromptsEn : quickPromptsHi;

  const handleSend = (textToSend) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    // Add user message
    const userMsg = { sender: 'user', text: query };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Generate intelligent contextual response
    setTimeout(() => {
      let botResponse = "";
      const lower = query.toLowerCase();

      if (lower.includes('knee') || lower.includes('घुटने') || lower.includes('joint') || lower.includes('pain')) {
        botResponse = lang === 'en'
          ? "For knee pain: 1. Note when the pain peaks (morning stiffness or after climbing stairs). 2. Key questions for your Orthopaedic doctor: 'Do I need an X-ray or MRI?', 'Are there targeted physiotherapy exercises for my cartilage?', and 'Should I take joint supplements?'. Avoid high-impact running until evaluated."
          : "घुटनों के दर्द के लिए: 1. ध्यान दें कि दर्द कब बढ़ता है (सुबह सोकर उठने पर या सीढ़ियां चढ़ते समय)। 2. अपने ऑर्थोपेडिक डॉक्टर से पूछें: 'क्या एक्स-रे की जरूरत है?', 'कौन सी फिजियोथेरेपी एक्सरसाइज सुरक्षित हैं?'। जब तक डॉक्टर न देख लें, भारी वजन उठाने से बचें।";
      } else if (lower.includes('sugar') || lower.includes('शुगर') || lower.includes('diabet') || lower.includes('मधुमेह')) {
        botResponse = lang === 'en'
          ? "For blood sugar management: Prioritize fiber-rich meals (methi seeds, oats, green vegetables), avoid sweetened tea/juices, and do a 15-minute brisk walk after meals. Fasting tests require 8-10 hours of fasting with plain water permitted. Always consult your Diabetologist for dosage changes."
          : "ब्लड शुगर के लिए: फाइबर से भरपूर भोजन लें (जैसे मेथी दाना, ओट्स, हरी सब्जियां)। मीठी चाय और पैकेज्ड जूस से बचें। भोजन के बाद 15 मिनट टहलना फायदेमंद है। फास्टिंग टेस्ट के लिए 8-10 घंटे का उपवास जरूरी होता है।";
      } else if (lower.includes('track') || lower.includes('opd') || lower.includes('टोकन') || lower.includes('queue') || lower.includes('curanex')) {
        botResponse = lang === 'en'
          ? "Curanex Live OPD Tracking lets you monitor the doctor's consultation queue from home! Once you book or take a walk-in token, open the Track OPD tab. You'll see the token currently inside the cabin and get an alert when only 2 patients remain so you arrive without waiting in crowded lobbies."
          : "क्युरैनेक्स लाइव ओपीडी ट्रैकिंग से आप घर बैठे डॉक्टर की कतार देख सकते हैं! जब आप टोकन लेते हैं, तो ट्रैक ओपीडी टैब में जाकर लाइव टोकन देख सकते हैं। जब 2 मरीज बाकी होंगे, तब आपको एसएमएस अलर्ट मिलेगा ताकि आपको अस्पताल में इंतजार न करना पड़े।";
      } else {
        botResponse = lang === 'en'
          ? "Thank you for sharing. For lifestyle wellness, maintain balanced hydration, 7-8 hours of restful sleep, and wholesome balanced meals. If you are experiencing persistent discomfort, I recommend booking an in-person or video consultation with one of our verified specialists right here on Curanex."
          : "साझा करने के लिए धन्यवाद। बेहतर स्वास्थ्य के लिए पर्याप्त पानी पिएं, 7-8 घंटे की गहरी नींद लें और पौष्टिक आहार लें। यदि परेशानी लगातार बनी हुई है, तो क्युरैनेक्स पर हमारे विशेषज्ञ डॉक्टर से परामर्श लेने की सलाह दी जाती है।";
      }

      setMessages(prev => [...prev, { sender: 'aarohi', text: botResponse }]);
      setIsTyping(false);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[600px] max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-orange-600 text-slate-950 p-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-slate-950 text-amber-300 flex items-center justify-center font-black shadow-md">
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base leading-none">Aarohi AI Coach</h3>
                <span className="bg-slate-950/20 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full">
                  BETA
                </span>
              </div>
              <p className="text-[11px] font-semibold text-slate-900 mt-0.5">
                {lang === 'en' ? 'Multilingual AI Health Companion' : 'आपकी स्वास्थ्य साथी'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Language toggle */}
            <button
              onClick={() => {
                const nextLang = lang === 'en' ? 'hi' : 'en';
                setLang(nextLang);
              }}
              className="bg-slate-950/15 hover:bg-slate-950/25 px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'हिन्दी' : 'English'}</span>
            </button>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-950/10 hover:bg-slate-950/20 flex items-center justify-center text-slate-950 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Medical disclaimer note */}
        <div className="bg-amber-50 border-b border-amber-200/80 px-3.5 py-2 flex items-center gap-2 text-[11px] text-amber-900">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <span>Aarohi provides wellness advice, not medical diagnosis. In emergencies, call 112/108.</span>
        </div>

        {/* Chat message history */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex items-start gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'aarohi' && (
                <div className="w-7 h-7 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold shadow-sm">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[80%] rounded-2xl p-3 text-xs sm:text-sm leading-relaxed shadow-sm ${
                  m.sender === 'user'
                    ? 'bg-blue-700 text-white rounded-tr-none'
                    : 'bg-white text-slate-800 rounded-tl-none border border-slate-200/80'
                }`}
              >
                {m.text}
              </div>

              {m.sender === 'user' && (
                <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Bot className="w-4 h-4 text-amber-500" />
              <span>Aarohi is analyzing...</span>
            </div>
          )}
        </div>

        {/* Quick prompt suggestions */}
        <div className="p-2.5 bg-white border-t border-slate-100 overflow-x-auto whitespace-nowrap space-x-1.5 no-scrollbar">
          {prompts.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="inline-block text-[11px] bg-slate-100 hover:bg-amber-100 hover:text-amber-900 text-slate-700 px-3 py-1.5 rounded-full font-medium transition-colors"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input bar */}
        <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
          <input
            type="text"
            placeholder={lang === 'en' ? "Ask Aarohi about health, diet, symptoms..." : "आरोही से स्वास्थ्य या लक्षणों के बारे में पूछें..."}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend();
            }}
            className="flex-1 text-xs sm:text-sm bg-slate-100 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-500 text-slate-900"
          />
          <button
            onClick={() => handleSend()}
            disabled={!inputText.trim()}
            className="bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-slate-950 font-bold p-2.5 rounded-xl transition-colors shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
