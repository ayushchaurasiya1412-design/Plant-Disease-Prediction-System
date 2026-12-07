import React, { useState, useRef, useEffect } from 'react';
import api from '../services/api';
import { 
  MessageSquare, 
  X, 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  RefreshCw, 
  Languages
} from 'lucide-react';

const INIT_MSG_EN = {
  sender: 'bot',
  text: 'Hello! I am your AI Plant Doctor & Agronomist. Ask me anything about tomato crop health, organic remedies, pesticide dosages, or disease treatments.',
  actions: [
    'How to treat Early Blight bullseye spots?',
    'Organic spray for Spider Mites?',
    'Tomato fertilizer schedule (NPK)?',
    'How often should I water tomato plants?'
  ]
};

const INIT_MSG_HI = {
  sender: 'bot',
  text: 'नमस्ते! मैं आपका AI Plant Doctor हूँ। टमाटर की बीमारियों, जैविक उपचार, कीटनाशक खुराक या सिंचाई से जुड़े कोई भी सवाल पूछें।',
  actions: [
    'अर्ली ब्लाइट का इलाज कैसे करें?',
    'मकड़ी के कीड़ों के लिए नीम का तेल?',
    'टमाटर के लिए उर्वरक की मात्रा (NPK)?',
    'टमाटर को कितना पानी देना चाहिए?'
  ]
};

export default function PlantDoctorChat({ diseaseContext = null }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isHindi, setIsHindi] = useState(false);
  const [messages, setMessages] = useState([INIT_MSG_EN]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // When language toggle changes, reset conversation with correct greeting
  const handleLangToggle = () => {
    const nextHindi = !isHindi;
    setIsHindi(nextHindi);
    setMessages([nextHindi ? INIT_MSG_HI : INIT_MSG_EN]);
    setInput('');
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (messageText = null) => {
    const textToSend = messageText || input;
    if (!textToSend.trim() || loading) return;

    const newMessages = [...messages, { sender: 'user', text: textToSend }];
    setMessages(newMessages);
    if (!messageText) setInput('');
    setLoading(true);

    try {
      const res = await api.post('/chat', {
        message: textToSend,
        disease_context: diseaseContext,
        language: isHindi ? 'hi' : 'en'   // ← send language to backend
      });

      setMessages([
        ...newMessages,
        {
          sender: 'bot',
          text: res.data.reply,
          actions: res.data.suggested_actions || []
        }
      ]);
    } catch (err) {
      setMessages([
        ...newMessages,
        {
          sender: 'bot',
          text: isHindi
            ? 'क्षमा करें, सर्वर से कनेक्ट नहीं हो पाया। कृपया बैकएंड सर्वर जांचें।'
            : 'Sorry, I encountered an issue connecting to the agronomist service. Please make sure the backend server is active.',
          actions: []
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl shadow-emerald-600/40 hover:scale-105 transition-all"
        title="Chat with AI Plant Doctor"
      >
        <div className="relative">
          <Bot className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-emerald-600 animate-ping" />
        </div>
        <span className="text-xs font-bold tracking-wide">
          {isOpen
            ? (isHindi ? 'बंद करें' : 'Close Doctor')
            : (isHindi ? 'AI वैद्य' : 'AI Plant Doctor')
          }
        </span>
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 sm:right-6 w-[94vw] sm:w-96 max-h-[580px] bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 flex flex-col overflow-hidden">

          {/* ── Header ── */}
          <div className="bg-gradient-to-r from-emerald-700 to-green-600 p-4 text-white flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold tracking-wide">
                  {isHindi ? 'AI Plant Doctor (वैद्य)' : 'AI Plant Doctor'}
                </h4>
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  <span>{isHindi ? 'कृषि विशेषज्ञ • सक्रिय' : 'Agricultural Specialist • Active'}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Hindi / English toggle */}
              <button
                onClick={handleLangToggle}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[10px] font-bold text-white transition-colors border border-white/20"
                title="Toggle Hindi / English"
              >
                <Languages className="w-3 h-3" />
                {isHindi ? 'EN' : 'हिंदी'}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* ── Language banner ── */}
          {isHindi && (
            <div className="bg-amber-50 border-b border-amber-200 px-4 py-1.5 text-[10px] text-amber-800 font-medium flex items-center gap-1.5">
              <span>🇮🇳</span>
              <span>हिंदी मोड सक्रिय — अब हिंदी में पूछें!</span>
            </div>
          )}

          {/* ── Messages ── */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 max-h-[380px] bg-slate-50/50 text-xs">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5 text-emerald-700" />
                  </div>
                )}

                <div className={`max-w-[80%] space-y-2 ${msg.sender === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
                  {/* Bubble */}
                  <div
                    className={`px-3.5 py-2.5 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                      msg.sender === 'user'
                        ? 'bg-emerald-600 text-white rounded-br-sm'
                        : 'bg-white text-slate-700 border border-slate-200 shadow-sm rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Quick action chips */}
                  {msg.actions?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {msg.actions.map((action, ai) => (
                        <button
                          key={ai}
                          onClick={() => handleSend(action)}
                          disabled={loading}
                          className="px-2.5 py-1 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-[10px] font-medium transition-colors disabled:opacity-50 text-left"
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {msg.sender === 'user' && (
                  <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5 text-slate-600" />
                  </div>
                )}
              </div>
            ))}

            {/* Loading indicator */}
            {loading && (
              <div className="flex gap-2.5 justify-start">
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-3.5 h-3.5 text-emerald-700" />
                </div>
                <div className="bg-white border border-slate-200 shadow-sm px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  <span className="ml-1 text-[10px] text-slate-400">
                    {isHindi ? 'सोच रहा हूँ...' : 'Analyzing...'}
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* ── Input Bar ── */}
          <div className="border-t border-slate-200 p-3 bg-white flex-shrink-0">
            <div className="flex gap-2 items-end">
              <div className="flex-1 relative">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={isHindi ? 'यहाँ टाइप करें... (Enter से भेजें)' : 'Ask about disease, fertilizer, treatment... (Enter to send)'}
                  className="w-full text-xs rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 pr-2 resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-400 leading-relaxed max-h-20 min-h-[40px]"
                  rows={1}
                  disabled={loading}
                />
              </div>
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || loading}
                className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
              >
                {loading
                  ? <RefreshCw className="w-4 h-4 animate-spin" />
                  : <Send className="w-4 h-4" />
                }
              </button>
            </div>
            <p className="text-[9px] text-slate-400 text-center mt-1.5">
              {isHindi
                ? '⚡ AI-आधारित जवाब — कृषि विशेषज्ञ से जरूर सलाह लें'
                : '⚡ AI-generated advice — always consult a certified agronomist'
              }
            </p>
          </div>
        </div>
      )}
    </>
  );
}
