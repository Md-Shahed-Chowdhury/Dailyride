import React, { useState } from 'react';
import { CHATS, USERS, RIDES } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Send, Phone, MoreVertical } from 'lucide-react';
import clsx from 'clsx';

export const Chat = () => {
  const { user } = useAuth();
  const [activeChatId, setActiveChatId] = useState(CHATS[0]?.id);
  const [newMessage, setNewMessage] = useState('');

  if (!user) return <div className="p-8 text-center pt-20">Please log in to chat.</div>;

  const activeChat = CHATS.find(c => c.id === activeChatId);
  // Find the other participant
  const otherParticipantId = activeChat?.participants.find(p => p !== user.id) || (user.id === 'u1' ? 'u2' : 'u1'); 
  const otherUser = USERS.find(u => u.id === otherParticipantId);
  const ride = RIDES.find(r => r.id === activeChat?.rideId);

  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    // In a real app we'd add to the message list
    setNewMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 h-[calc(100vh-64px)]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
         
         {/* Sidebar List */}
         <div className={clsx("h-full flex flex-col", activeChatId ? "hidden md:flex" : "flex")}>
            <div className="mb-4">
              <h1 className="text-2xl font-bold text-slate-900">Messages</h1>
            </div>
            <Card className="flex-1 overflow-y-auto" noPadding style={{ maxHeight: 'calc(100vh - 150px)' }}>
               {CHATS.map(chat => {
                 const otherId = chat.participants.find(p => p !== user.id) || 'u2';
                 const other = USERS.find(u => u.id === otherId);
                 const lastMsg = chat.messages[chat.messages.length - 1];
                 
                 return (
                   <div 
                     key={chat.id} 
                     onClick={() => setActiveChatId(chat.id)}
                     className={clsx(
                       "p-4 border-b border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors",
                       activeChatId === chat.id && "bg-indigo-50 border-indigo-200"
                     )}
                   >
                     <div className="flex gap-3">
                        <img src={other.avatar} alt={other.name} className="w-12 h-12 rounded-full object-cover bg-slate-200" />
                        <div className="flex-1 min-w-0">
                           <div className="flex justify-between items-baseline mb-1">
                              <h3 className="font-semibold text-slate-900 truncate">{other.name}</h3>
                              <span className="text-xs text-slate-500">{lastMsg.time}</span>
                           </div>
                           <p className="text-sm text-slate-500 truncate">{lastMsg.senderId === user.id ? 'You: ' : ''}{lastMsg.text}</p>
                        </div>
                     </div>
                   </div>
                 );
               })}
            </Card>
         </div>

         {/* Chat Window */}
         <div className={clsx("md:col-span-2 h-full flex flex-col", !activeChatId ? "hidden md:flex" : "flex")}>
            {activeChat ? (
               <Card className="flex-1 flex flex-col overflow-hidden h-full" noPadding>
                  {/* Header */}
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-white">
                     <div className="flex items-center gap-3">
                        <button className="md:hidden mr-2" onClick={() => setActiveChatId(null)}>←</button>
                        <img src={otherUser.avatar} alt={otherUser.name} className="w-10 h-10 rounded-full object-cover" />
                        <div>
                           <h3 className="font-semibold text-slate-900">{otherUser.name}</h3>
                           <p className="text-xs text-slate-500">{ride ? `${ride.origin} → ${ride.destination}` : 'Trip Details'}</p>
                        </div>
                     </div>
                     <div className="flex gap-2">
                        <Button variant="ghost" size="sm" className="rounded-full w-10 h-10 p-0 flex items-center justify-center">
                           <Phone className="w-5 h-5 text-slate-600" />
                        </Button>
                        <Button variant="ghost" size="sm" className="rounded-full w-10 h-10 p-0 flex items-center justify-center">
                           <MoreVertical className="w-5 h-5 text-slate-600" />
                        </Button>
                     </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
                     {activeChat.messages.map(msg => {
                        const isMe = msg.senderId === user.id;
                        return (
                           <div key={msg.id} className={clsx("flex", isMe ? "justify-end" : "justify-start")}>
                              <div className={clsx(
                                 "max-w-[70%] rounded-2xl px-4 py-2 shadow-sm",
                                 isMe ? "bg-indigo-600 text-white rounded-tr-none" : "bg-white text-slate-800 border border-slate-100 rounded-tl-none"
                              )}>
                                 <p className="text-sm">{msg.text}</p>
                                 <p className={clsx("text-[10px] mt-1 text-right opacity-70", isMe ? "text-indigo-200" : "text-slate-400")}>
                                    {msg.time}
                                 </p>
                              </div>
                           </div>
                        );
                     })}
                  </div>

                  {/* Input */}
                  <div className="p-4 bg-white border-t border-slate-100">
                     <form onSubmit={handleSend} className="flex gap-2">
                        <input 
                          type="text" 
                          placeholder="Type a message..." 
                          className="flex-1 rounded-full border border-slate-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                          value={newMessage}
                          onChange={e => setNewMessage(e.target.value)}
                        />
                        <Button type="submit" className="rounded-full w-10 h-10 p-0 flex items-center justify-center">
                           <Send className="w-5 h-5" />
                        </Button>
                     </form>
                  </div>
               </Card>
            ) : (
               <div className="h-full flex items-center justify-center text-slate-400">
                  Select a chat to start messaging
               </div>
            )}
         </div>
      </div>
    </div>
  );
};
