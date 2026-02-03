import { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { 
  Send, Sparkles, BookOpen, ChevronRight, 
  CheckCircle, Menu, X, MessageSquare, GraduationCap 
} from 'lucide-react';
import { COURSES } from './data';
import { sendMessageToAI } from './services/ai';
import type { ChatMessage, Lesson } from './types';

function App() {
  const [activeLesson, setActiveLesson] = useState<Lesson>(COURSES[0].lessons[0]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // Mobile UI States
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    const savedChat = localStorage.getItem(`chat_${activeLesson.id}`);
    if (savedChat) {
      setMessages(JSON.parse(savedChat));
    } else {
      setMessages([{
        role: 'assistant',
        content: `Halo! Saya **Mentor AI** kamu. Mari kita bahas **${activeLesson.title}**. Ingin ringkasan atau langsung latihan soal?`,
        timestamp: Date.now()
      }]);
    }
  }, [activeLesson.id]);

  const chatEndRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || input;
    if (!textToSend.trim()) return;

    const newMsg: ChatMessage = { role: 'user', content: textToSend, timestamp: Date.now() };
    const updatedMessages = [...messages, newMsg];
    
    setMessages(updatedMessages);
    setInput('');
    setIsTyping(true);

    const aiReply = await sendMessageToAI(updatedMessages, activeLesson.content);
    const aiMsg: ChatMessage = { role: 'assistant', content: aiReply, timestamp: Date.now() };
    
    const finalMessages = [...updatedMessages, aiMsg];
    setMessages(finalMessages);
    localStorage.setItem(`chat_${activeLesson.id}`, JSON.stringify(finalMessages));
    setIsTyping(false);
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden font-sans">
      
      {/* --- SIDEBAR (Desktop & Mobile) --- */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-slate-900/50 backdrop-blur-xl border-r border-slate-800 transform transition-transform duration-300 ease-in-out
        lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-500/20">
              <GraduationCap className="text-white" size={24} />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              Lumina Learn
            </h1>
            <button className="lg:hidden ml-auto" onClick={() => setIsSidebarOpen(false)}>
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto space-y-1">
            <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Kurikulum</p>
            {COURSES[0].lessons.map((lesson) => (
              <button
                key={lesson.id}
                onClick={() => {
                  setActiveLesson(lesson);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group ${
                  activeLesson.id === lesson.id 
                  ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-600/20' 
                  : 'hover:bg-slate-800/50 text-slate-400 hover:text-slate-200'
                }`}
              >
                {activeLesson.id === lesson.id ? <CheckCircle size={18} /> : <BookOpen size={18} />}
                <span className="text-sm font-medium truncate">{lesson.title}</span>
                <ChevronRight size={14} className={`ml-auto transition-transform ${activeLesson.id === lesson.id ? 'rotate-90' : 'opacity-0 group-hover:opacity-100'}`} />
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 flex flex-col min-w-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950">
        {/* Header Mobile */}
        <header className="lg:hidden h-16 border-b border-slate-800 flex items-center px-4 justify-between bg-slate-950/50 backdrop-blur-md">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-slate-800 rounded-lg">
            <Menu size={24} />
          </button>
          <span className="font-bold text-indigo-400 leading-none">Lumina</span>
          <button onClick={() => setIsChatOpen(!isChatOpen)} className="p-2 hover:bg-slate-800 rounded-lg text-indigo-400 relative">
            <MessageSquare size={24} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-pink-500 rounded-full"></span>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-6 lg:p-12 scroll-smooth">
          <div className="max-w-3xl mx-auto">
            <div className="mb-8 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold border border-indigo-500/20 uppercase tracking-widest">Materi</span>
              <div className="h-px flex-1 bg-slate-800"></div>
            </div>
            
            <article className="prose prose-invert prose-slate max-w-none">
              <ReactMarkdown 
                components={{
                  h1: ({node, ...props}) => <h1 className="text-3xl lg:text-4xl font-extrabold mb-6 text-white leading-tight" {...props} />,
                  h2: ({node, ...props}) => <h2 className="text-xl font-bold mt-8 mb-4 text-indigo-300 border-l-4 border-indigo-500 pl-4" {...props} />,
                  p: ({node, ...props}) => <p className="text-slate-400 leading-relaxed mb-4 text-lg" {...props} />,
                  ul: ({node, ...props}) => <ul className="space-y-2 mb-6 list-disc list-inside text-slate-400" {...props} />,
                  strong: ({node, ...props}) => <strong className="text-indigo-200 font-semibold" {...props} />,
                }}
              >
                {activeLesson.content}
              </ReactMarkdown>
            </article>

            {/* Hint for mobile to open chat */}
            <div className="mt-12 p-6 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 lg:hidden shadow-xl">
              <h3 className="font-bold text-white flex items-center gap-2 mb-2">
                <Sparkles size={18} /> Butuh Bantuan?
              </h3>
              <p className="text-indigo-100 text-sm mb-4">Tanya Mentor AI untuk penjelasan lebih detail atau minta latihan soal.</p>
              <button 
                onClick={() => setIsChatOpen(true)}
                className="w-full py-3 bg-white text-indigo-600 rounded-xl font-bold shadow-lg shadow-black/20 active:scale-95 transition-transform"
              >
                Chat Mentor Sekarang
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* --- AI MENTOR PANEL --- */}
      <aside className={`
        fixed inset-y-0 right-0 z-50 w-full lg:w-[400px] bg-slate-900 border-l border-slate-800 flex flex-col transform transition-transform duration-300 ease-in-out
        lg:relative lg:translate-x-0 ${isChatOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        {/* Chat Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/80 backdrop-blur-md sticky top-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center font-bold text-white shadow-lg">AI</div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-slate-900 rounded-full"></div>
            </div>
            <div>
              <h4 className="font-bold text-sm">Mentor Pribadi</h4>
              <p className="text-[10px] text-emerald-400 font-medium uppercase tracking-widest italic">AI Active Now</p>
            </div>
          </div>
          <button className="lg:hidden p-2 hover:bg-slate-800 rounded-lg text-slate-400" onClick={() => setIsChatOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-slate-900/30">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start underline-none'}`}>
              <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-none'
              }`}>
                <div className="prose prose-sm prose-invert prose-p:leading-tight">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-slate-800 px-4 py-3 rounded-2xl rounded-tl-none animate-pulse text-indigo-400 text-xs font-medium">
                Mentor sedang berpikir...
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Quick Actions */}
        <div className="px-4 py-2 flex gap-2 overflow-x-auto no-scrollbar">
          <button 
            onClick={() => handleSendMessage("Beri saya 1 soal latihan essay singkat dari materi ini.")}
            className="whitespace-nowrap px-3 py-1.5 rounded-full border border-slate-700 bg-slate-800 text-xs text-slate-300 hover:border-indigo-500 transition-colors"
          >
            📝 Minta Soal
          </button>
          <button 
            onClick={() => handleSendMessage("Berikan rangkuman poin-poin penting dari materi ini.")}
            className="whitespace-nowrap px-3 py-1.5 rounded-full border border-slate-700 bg-slate-800 text-xs text-slate-300 hover:border-indigo-500 transition-colors"
          >
            💡 Rangkuman
          </button>
        </div>

        {/* Input area */}
        <div className="p-5 bg-slate-900">
          <div className="relative flex items-center">
            <input 
              type="text" 
              placeholder="Tanya apa saja..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              className="w-full bg-slate-800 border border-slate-700 text-white text-sm rounded-xl pl-4 pr-12 py-3.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-slate-500"
            />
            <button 
              onClick={() => handleSendMessage()} 
              disabled={isTyping || !input.trim()}
              className="absolute right-2 p-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 text-white rounded-lg transition-colors shadow-lg"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {(isSidebarOpen || (isChatOpen && window.innerWidth < 1024)) && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => { setIsSidebarOpen(false); setIsChatOpen(false); }}
        />
      )}
    </div>
  );
}

export default App;