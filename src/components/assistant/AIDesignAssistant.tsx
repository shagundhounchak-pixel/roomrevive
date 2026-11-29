import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ChatMessage } from '../../types';
import { Bot, Send, Sparkles, User, MessageCircle, X, ChevronDown } from 'lucide-react';

export const AIDesignAssistant: React.FC = () => {
  const { setActiveView } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'assistant',
      content:
        "Hello! I am your RoomRevive AI Interior Design Assistant. Tell me about your room, style preference, or budget, and I'll suggest color palettes, space-saving layouts, and furnishing ideas.",
      timestamp: 'Just now',
      suggestedActions: [
        'Small bedroom with ₹10,000 budget',
        'Modern Japandi living room advice',
        'Warm lighting ideas for dining'
      ]
    }
  ]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      content: text,
      timestamp: 'Just now'
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    // Rule-based interior design intelligence with transparent AI labeling
    setTimeout(() => {
      let reply = '';
      const lower = text.toLowerCase();

      if (lower.includes('budget') || lower.includes('₹') || lower.includes('10,000')) {
        reply =
          'For a budget of ₹10,000, focus on high-impact focal upgrades: 1) Neutral textured cotton curtains to visually heighten windows (₹1,500–₹2,500), 2) A woven jute or flat-weave area rug (₹2,500–₹3,500), and 3) Warm ambient floor/table lighting (2700K) to create depth without repainting the entire room.';
      } else if (lower.includes('small') || lower.includes('bedroom') || lower.includes('compact')) {
        reply =
          'To make a compact room feel spacious: 1) Choose low-profile furniture with slender legs that reveal floor space, 2) Use light tones such as warm ivory, soft beige, or pale sage, 3) Hang mirrors opposite natural light sources, and 4) Install floating shelves instead of bulky cabinets.';
      } else if (lower.includes('japandi') || lower.includes('scandinavian')) {
        reply =
          'Japandi combines Scandinavian cozy warmth (hygge) with Japanese wabi-sabi minimalism. Use untreated light oak woods, oatmeal textured bouclé fabrics, matte ceramic vases, and delicate paper pendant lamps.';
      } else {
        reply =
          'That sounds like a wonderful space! For optimal results, pick a dominant 60-30-10 color scheme: 60% neutral walls/flooring, 30% complementary furniture tones, and 10% bold accent textures. You can also upload a photo directly in our AI Room Makeover Studio to see this visualized.';
      }

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        content: reply,
        timestamp: 'Just now',
        suggestedActions: ['Open AI Room Studio', 'Explore Interior Styles']
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#4E6E58] hover:bg-[#3D5745] text-white px-4 py-3 rounded-full shadow-2xl transition hover:scale-105 group border border-stone-200"
        >
          <div className="relative">
            <Bot className="w-5 h-5 text-white" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-amber-400 rounded-full animate-ping" />
          </div>
          <span className="text-sm font-semibold pr-1">AI Design Assistant</span>
        </button>
      )}

      {/* Chat Window Panel */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-2rem)] h-[540px] bg-white rounded-3xl shadow-2xl border border-stone-200 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          {/* Header */}
          <div className="bg-[#FAF8F5] border-b border-stone-200 p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#4E6E58] text-white flex items-center justify-center shadow-xs">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm text-stone-900 flex items-center gap-1.5">
                  AI Design Assistant
                  <span className="text-[10px] bg-[#EBF1ED] text-[#4E6E58] px-1.5 py-0.2 rounded font-sans uppercase">
                    AI
                  </span>
                </h4>
                <p className="text-[11px] text-stone-500">Interior styling & layout advice</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-200/50"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAF8F5]/30">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="w-6 h-6 rounded-full bg-[#4E6E58] text-white flex items-center justify-center shrink-0 mt-0.5 text-xs">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl p-3 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-stone-900 text-white rounded-br-xs'
                      : 'bg-white text-stone-800 border border-stone-200/80 rounded-bl-xs shadow-xs'
                  }`}
                >
                  <p>{msg.content}</p>

                  {/* Suggested Quick Prompt Pills */}
                  {msg.suggestedActions && (
                    <div className="mt-2.5 pt-2 border-t border-stone-100 flex flex-wrap gap-1.5">
                      {msg.suggestedActions.map((action, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            if (action === 'Open AI Room Studio') {
                              setActiveView('makeover');
                              setIsOpen(false);
                            } else if (action === 'Explore Interior Styles') {
                              setActiveView('explore');
                              setIsOpen(false);
                            } else {
                              handleSend(action);
                            }
                          }}
                          className="bg-[#FAF8F5] hover:bg-stone-100 text-[#4E6E58] border border-stone-200 px-2 py-1 rounded-full text-[10px] font-medium transition"
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-stone-400 pl-8">
                <span className="w-1.5 h-1.5 bg-[#4E6E58] rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-[#4E6E58] rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-[#4E6E58] rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            )}
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-white border-t border-stone-200 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask for advice on styles, palettes, budgets..."
              className="flex-1 bg-stone-50 border border-stone-200 px-3.5 py-2 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#4E6E58]"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="bg-[#4E6E58] text-white p-2 rounded-xl hover:bg-[#3D5745] disabled:opacity-40 transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
