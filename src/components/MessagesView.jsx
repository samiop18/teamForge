import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MoreVertical, Paperclip, Send, Smile, ArrowLeft, Check, CheckCheck, Phone, Video, UsersRound, Lock } from 'lucide-react';

export default function MessagesView({ initialTarget }) {
  const [activeChatId, setActiveChatId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const messagesEndRef = useRef(null);

  // Mock initial chat data highlighting Group & DM features
  const [chats, setChats] = useState([
    {
      id: 1,
      name: "Alpha Strike Squad",
      type: "group",
      avatar: "AS",
      color: "bg-[#00a884]",
      isOnline: true,
      messages: [
        { id: 101, text: "Welcome to Alpha Strike! Let's build something incredible.", sender: "Alex Mercer", time: "10:00 AM", isMine: false },
        { id: 102, text: "Glad to be here! Setting up my development environment now.", sender: "You", time: "10:05 AM", isMine: true },
        { id: 103, text: "Excellent. I've sent the repository keys in the secure channel.", sender: "Alex Mercer", time: "10:10 AM", isMine: false },
        { id: 104, text: "Checking them now. Looks good.", sender: "Sarah Chen", time: "10:15 AM", isMine: false },
      ]
    },
    {
      id: 2,
      name: "Chris Evans",
      type: "dm",
      avatar: "CE",
      color: "bg-teal-600",
      isOnline: false,
      messages: [
        { id: 201, text: "Hey! Saw your application on the Discovery feed.", sender: "Chris", time: "Yesterday", isMine: false },
        { id: 202, text: "Yes, I'm very interested in the DevSecOps role.", sender: "You", time: "Yesterday", isMine: true, status: 'read' },
        { id: 203, text: "Perfect. When are you free for a quick calibration call?", sender: "Chris", time: "09:30 AM", isMine: false },
      ]
    },
    {
      id: 3,
      name: "Data Wraiths Core",
      type: "group",
      avatar: "DW",
      color: "bg-purple-600",
      isOnline: true,
      messages: [
        { id: 301, text: "Pipeline deployments completely failed at sector 7.", sender: "Samantha", time: "Tuesday", isMine: false },
        { id: 302, text: "I'll run a diagnostic algorithm on it tonight.", sender: "You", time: "Tuesday", isMine: true, status: 'read' }
      ]
    }
  ]);

  useEffect(() => {
    if (initialTarget) {
      setChats(prev => {
        if (!prev.find(c => c.id === initialTarget.id)) {
          return [{
            id: initialTarget.id,
            name: initialTarget.name,
            type: initialTarget.type,
            avatar: initialTarget.avatar,
            color: 'bg-indigo-600',
            isOnline: true,
            messages: []
          }, ...prev];
        }
        return prev;
      });
      setActiveChatId(initialTarget.id);
    }
  }, [initialTarget]);

  const activeChat = chats.find(c => c.id === activeChatId);
  const filteredChats = chats.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeChat?.messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!messageInput.trim() || !activeChatId) return;

    const newMessage = {
      id: Date.now(),
      text: messageInput.trim(),
      sender: "You",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMine: true,
      status: 'sent'
    };

    setChats(chats.map(c => 
      c.id === activeChatId ? { ...c, messages: [...c.messages, newMessage] } : c
    ));
    
    setMessageInput('');
    
    // Simulate simulated read receipt transition after 2 seconds
    setTimeout(() => {
      setChats(prevChats => prevChats.map(c => {
         if (c.id === activeChatId) {
            return {
               ...c,
               messages: c.messages.map(m => m.id === newMessage.id ? { ...m, status: 'read' } : m)
            };
         }
         return c;
      }));
    }, 2000);
  };

  return (
    <div className="flex w-full h-[calc(100vh-64px)] md:h-full bg-[#0b141a] overflow-hidden z-20 absolute inset-0 text-[#e9edef] font-sans">
      
      {/* ----------------- LEFT PANE: Chat List ----------------- */}
      <div className={`${activeChatId ? 'hidden md:flex' : 'flex'} w-full md:w-80 lg:w-[400px] flex-col border-r border-[#202c33] bg-[#111b21] relative`}>
        
        {/* Sidebar Header */}
        <div className="p-6 pb-2">
           <h2 className="text-2xl font-black tracking-tight text-[#e9edef] flex items-center gap-2">
              Messages
              <span className="text-[9px] bg-[#00a884]/20 border border-[#00a884]/40 text-[#00a884] px-2 py-0.5 rounded-full uppercase tracking-widest mt-1">Encrypted</span>
           </h2>
        </div>

        {/* Search Bar */}
        <div className="px-6 py-4">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#8696a0] group-focus-within:text-[#00a884] transition-colors">
              <Search size={16} strokeWidth={3} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className="w-full bg-[#0b141a] text-[#e9edef] pl-11 pr-4 py-3 rounded-2xl border-[1.5px] border-[#202c33] focus:border-[#00a884] outline-none placeholder-[#8696a0] text-sm font-bold transition-all shadow-inner"
            />
          </div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto bg-[#111b21] custom-scrollbar">
          <AnimatePresence>
            {filteredChats.map(chat => {
              const lastMessage = chat.messages[chat.messages.length - 1];
              return (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  key={chat.id}
                  onClick={() => setActiveChatId(chat.id)}
                  className={`flex items-center gap-4 px-6 py-4 mx-2 rounded-2xl cursor-pointer hover:bg-[#202c33]/50 transition-all border ${activeChatId === chat.id ? 'bg-[#202c33] border-[#00a884]/40 shadow-md' : 'border-transparent'}`}
                >
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-lg text-white shadow-inner ${chat.color}`}>
                      {chat.avatar}
                    </div>
                    {chat.type === "group" && (
                      <div className="absolute -bottom-1 -right-1 bg-[#111b21] rounded-full p-1 border-2 border-[#111b21] shadow-md">
                        <UsersRound size={12} className="text-[#00a884]" />
                      </div>
                    )}
                  </div>

                  {/* Chat Preview */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="font-bold text-[#e9edef] truncate">{chat.name}</h4>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#8696a0]">{lastMessage?.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-[#8696a0] truncate">
                      {lastMessage?.isMine && (
                         <span className={lastMessage.status === 'read' ? 'text-[#00a884]' : 'text-[#8696a0]'}>
                           <CheckCheck size={14} strokeWidth={3} />
                         </span>
                      )}
                      <p className="truncate w-full font-medium">{lastMessage?.text}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
          {filteredChats.length === 0 && (
             <div className="p-8 text-center text-[#8696a0] text-sm">No chats found.</div>
          )}
        </div>
      </div>

      {/* ----------------- RIGHT PANE: Chat Area ----------------- */}
      <div className={`${!activeChatId ? 'hidden md:flex' : 'flex'} flex-1 flex-col bg-[#0b141a] relative h-full`}>
        
        {/* Background Overlay */}
        <div className="absolute inset-0 background-doodle opacity-20 pointer-events-none z-0"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b141a] to-[#0b141a]/60 z-0 pointer-events-none"></div>

        {activeChat ? (
          <>
            {/* Header */}
            <div className="h-20 px-6 bg-[#111b21]/80 backdrop-blur-xl border-b border-[#202c33] flex items-center justify-between z-10 m-4 rounded-[2rem] shadow-lg">
              <div className="flex items-center gap-4">
                <button onClick={() => setActiveChatId(null)} className="md:hidden p-2 -ml-2 text-[#8696a0] hover:bg-[#2a3942] rounded-full transition-colors">
                  <ArrowLeft size={24} />
                </button>
                <div className="relative">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-white shadow-inner ${activeChat.color}`}>
                    {activeChat.avatar}
                  </div>
                  {activeChat.isOnline && (
                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#00a884] rounded-full border-[3px] border-[#111b21]"></div>
                  )}
                </div>
                <div>
                  <h3 className="font-black text-[#e9edef] text-lg tracking-tight">{activeChat.name}</h3>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#00a884]">{activeChat.type === 'group' ? 'Squad Channel' : (activeChat.isOnline ? 'Online via Uplink' : 'Offline')}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[#8696a0]">
                 <button className="p-3 hover:bg-[#202c33] hover:text-[#00a884] rounded-xl transition-all hidden sm:block outline-none"><Video size={20} /></button>
                 <button className="p-3 hover:bg-[#202c33] hover:text-[#00a884] rounded-xl transition-all hidden sm:block outline-none"><Phone size={20} /></button>
                 <div className="w-px h-6 bg-[#202c33] hidden sm:block mx-1"></div>
                 <button className="p-3 hover:bg-[#202c33] hover:text-[#e9edef] rounded-xl transition-all outline-none"><Search size={20} /></button>
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 z-10 custom-scrollbar flex flex-col gap-1">
              {/* Security Banner */}
              <div className="flex justify-center mb-6 mt-4">
                 <div className="bg-[#111b21]/80 backdrop-blur-sm text-[#ffeb3b] text-xs font-bold py-2 px-4 rounded-xl border border-[#202c33] max-w-sm text-center shadow-lg">
                    🔒 Comm link established. All messages are End-to-End Encrypted via Neural Keys.
                 </div>
              </div>

              {activeChat.messages.map((msg, index) => {
                const showSender = activeChat.type === 'group' && !msg.isMine && (index === 0 || activeChat.messages[index - 1].sender !== msg.sender);
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    key={msg.id}
                    className={`flex ${msg.isMine ? 'justify-end' : 'justify-start'} mb-4 relative px-4 md:px-8`}
                  >
                    {!msg.isMine && activeChat.type === 'group' && (
                       <div className="w-8 h-8 rounded-full bg-[#202c33] flex items-center justify-center text-xs font-black text-[#8696a0] flex-shrink-0 mr-3 mt-1 shadow-inner">
                          {msg.sender.substring(0,2).toUpperCase()}
                       </div>
                    )}
                    
                    <div className={`flex flex-col ${msg.isMine ? 'items-end' : 'items-start'} max-w-[85%] md:max-w-[70%]`}>
                       <div className={`rounded-3xl px-5 py-3 shadow-lg relative ${
                           msg.isMine 
                             ? 'bg-[#00a884] text-white rounded-tr-sm' 
                             : 'bg-[#111b21] border border-[#202c33] text-[#e9edef] rounded-tl-sm'
                         }`}
                       >
                         {/* Optional Sender Name for Groups */}
                         {showSender && !msg.isMine && (
                           <div className="text-[11px] font-black text-[#00a884] mb-1.5 tracking-wide">{msg.sender}</div>
                         )}
                         
                         <p className="text-[15px] leading-relaxed whitespace-pre-wrap font-medium">
                           {msg.text}
                         </p>
                       </div>
                       
                       {/* Meta/Time Below Bubble */}
                       <div className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest mt-2 px-1 ${msg.isMine ? 'text-[#00a884]' : 'text-[#8696a0]'}`}>
                         <span>{msg.time}</span>
                         {msg.isMine && (
                           <span>{msg.status === 'sent' ? <Check size={12} strokeWidth={3} /> : <CheckCheck size={12} strokeWidth={3} />}</span>
                         )}
                       </div>
                    </div>
                  </motion.div>
                );
              })}
              <div ref={messagesEndRef} className="h-4" />
            </div>

            {/* Input Console */}
            <form onSubmit={handleSend} className="p-4 z-10 w-full mb-2">
               <div className="bg-[#111b21]/80 backdrop-blur-xl border border-[#202c33] focus-within:border-[#00a884]/50 rounded-[2rem] p-2 flex items-end gap-3 shadow-lg transition-colors mx-auto w-full">
                 <button type="button" className="p-3 text-[#8696a0] hover:text-[#00a884] hover:bg-[#0b141a] rounded-xl transition-all mb-1 outline-none">
                    <Paperclip size={22} className="transform -rotate-45" />
                 </button>
                 
                 <div className="flex-1 flex items-center mb-1">
                   <textarea
                     value={messageInput}
                     onChange={(e) => setMessageInput(e.target.value)}
                     onKeyDown={(e) => {
                       if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(e); }
                     }}
                     placeholder="Transmit encrypted message..."
                     className="w-full bg-transparent text-[#e9edef] px-2 py-3 focus:outline-none resize-none max-h-32 min-h-[44px] custom-scrollbar text-[15px] font-medium placeholder-[#8696a0]/60"
                     rows="1"
                     style={{ height: '48px' }}
                   />
                 </div>

                 <button 
                    type="submit" 
                    disabled={!messageInput.trim()} 
                    className="h-14 w-14 flex-shrink-0 bg-[#00a884] disabled:bg-[#202c33] disabled:text-[#8696a0] text-white rounded-[1.5rem] flex items-center justify-center transition-all hover:bg-[#00b08a] shadow-[0_4px_15px_rgba(0,168,132,0.3)] disabled:shadow-none mb-0.5 outline-none"
                 >
                    <Send size={22} className="ml-1" />
                 </button>
               </div>
            </form>
          </>
        ) : (
          /* Empty State when no chat is selected */
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 z-10 bg-[#202c33]/30">
            <div className="w-80 h-80 mb-8 opacity-20">
               <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" className="fill-current text-[#8696a0]"><path d="M24 2H8C4.686 2 2 4.686 2 8v12c0 3.314 2.686 6 6 6h4v3.5l5.5-3.5h6c3.314 0 6-2.686 6-6V8c0-3.314-2.686-6-6-6zm4 18c0 2.206-1.794 4-4 4h-6.5l-3.5 1.5v-1.5H8c-2.206 0-4-1.794-4-4V8c0-2.206 1.794-4 4-4h16c2.206 0 4 1.794 4 4v12zm-3-8h-2c-.552 0-1-.448-1-1s.448-1 1-1h2c.552 0 1 .448 1 1s-.448 1-1 1zm-6 0h-8c-.552 0-1-.448-1-1s.448-1 1-1h8c.552 0 1 .448 1 1s-.448 1-1 1zm6 4h-2c-.552 0-1-.448-1-1s.448-1 1-1h2c.552 0 1 .448 1 1s-.448 1-1 1zm-6 0h-8c-.552 0-1-.448-1-1s.448-1 1-1h8c.552 0 1 .448 1 1s-.448 1-1 1zm6 4h-2c-.552 0-1-.448-1-1s.448-1 1-1h2c.552 0 1 .448 1 1s-.448 1-1 1zm-6 0h-8c-.552 0-1-.448-1-1s.448-1 1-1h8c.552 0 1 .448 1 1s-.448 1-1 1z"/></svg>
            </div>
            <h2 className="text-3xl tracking-tight text-[#e9edef] mb-3">TeamForge Web Comms</h2>
            <p className="text-[#8696a0] max-w-sm leading-relaxed mb-10 text-sm">Send and receive messages without keeping your primary terminal online.<br/>End-to-End Encryption enabled.</p>
            <div className="bg-[#202c33] px-4 py-1.5 rounded-full text-xs font-bold text-[#8696a0] flex items-center gap-2 border border-[#2a3942]">
               <Lock size={12} /> Your personal messages are end-to-end encrypted
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
