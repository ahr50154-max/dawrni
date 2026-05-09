'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Send, Paperclip, Image as ImageIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { createSupabaseBrowserClient } from '@/lib/supabase/browser';
import { apiClient } from '@/lib/api/client';
import { formatDate } from '@/lib/utils/format-date';

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  type: 'text' | 'image' | 'file' | 'system';
  media_url?: string | null;
  is_read: boolean;
  created_at: string;
}

interface ChatWindowProps {
  conversationId: string;
  currentUserId: string;
  otherPartyName: string;
}

export function ChatWindow({ conversationId, currentUserId, otherPartyName }: ChatWindowProps) {
  const t = useTranslations('chat');
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const supabase = createSupabaseBrowserClient();

  const loadMessages = useCallback(async () => {
    try {
      const { data } = await apiClient.get<Message[]>(`/conversations/${conversationId}/messages`);
      setMessages(Array.isArray(data) ? data : []);
    } catch {
      setMessages([]);
    }
  }, [conversationId]);

  useEffect(() => {
    loadMessages();

    const channel = supabase
      .channel(`messages:${conversationId}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages', filter: `conversation_id=eq.${conversationId}` },
        (payload) => {
          const newMsg = payload.new as Message;
          setMessages((prev) => {
            if (prev.some((m) => m.id === newMsg.id)) return prev;
            return [...prev, newMsg];
          });
          bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
        },
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [conversationId, loadMessages, supabase]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'auto' });
  }, [messages]);

  const sendMessage = async () => {
    const content = text.trim();
    if (!content || sending) return;
    setSending(true);
    setText('');
    try {
      await apiClient.post(`/conversations/${conversationId}/messages`, { content, type: 'text' });
    } catch {
      setText(content);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Group messages by date
  const groupedMessages: Array<{ date: string; messages: Message[] }> = [];
  let currentDate = '';
  messages.forEach((msg) => {
    const date = new Date(msg.created_at).toLocaleDateString();
    if (date !== currentDate) {
      currentDate = date;
      groupedMessages.push({ date, messages: [msg] });
    } else {
      groupedMessages[groupedMessages.length - 1].messages.push(msg);
    }
  });

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div
        className="flex items-center gap-3 px-4 h-14 border-b shrink-0"
        style={{ borderColor: 'var(--divider)' }}
      >
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
          style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--accent-orange)' }}
        >
          {otherPartyName[0]?.toUpperCase()}
        </div>
        <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
          {otherPartyName}
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4">
        {groupedMessages.map(({ date, messages: msgs }) => (
          <div key={date} className="flex flex-col gap-2">
            <div className="flex items-center gap-2 justify-center">
              <div className="flex-1 h-px" style={{ backgroundColor: 'var(--divider)' }} />
              <span className="text-xs px-2" style={{ color: 'var(--text-secondary)' }}>
                {date === new Date().toLocaleDateString() ? t('today') : date}
              </span>
              <div className="flex-1 h-px" style={{ backgroundColor: 'var(--divider)' }} />
            </div>

            {msgs.map((msg) => {
              const isMine = msg.sender_id === currentUserId;
              const isSystem = msg.type === 'system';

              if (isSystem) {
                return (
                  <p key={msg.id} className="text-xs text-center" style={{ color: 'var(--text-secondary)' }}>
                    {msg.content}
                  </p>
                );
              }

              return (
                <div key={msg.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className="max-w-xs px-3 py-2 rounded-2xl text-sm"
                    style={{
                      backgroundColor: isMine ? 'var(--accent-orange)' : 'var(--bg-surface-alt)',
                      color: isMine ? 'white' : 'var(--text-primary)',
                      borderBottomRightRadius: isMine ? 4 : undefined,
                      borderBottomLeftRadius: isMine ? undefined : 4,
                    }}
                  >
                    {msg.content}
                    <p className="text-xs mt-0.5 opacity-70 text-right">
                      {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div
        className="px-4 py-3 border-t flex items-end gap-2"
        style={{ borderColor: 'var(--divider)' }}
      >
        <button aria-label={t('sendFile')} style={{ color: 'var(--text-secondary)' }} className="shrink-0 p-1">
          <Paperclip size={18} />
        </button>
        <button aria-label={t('sendImage')} style={{ color: 'var(--text-secondary)' }} className="shrink-0 p-1">
          <ImageIcon size={18} />
        </button>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t('typeMessage')}
          rows={1}
          className="flex-1 resize-none rounded-xl px-3 py-2 text-sm outline-none"
          style={{
            backgroundColor: 'var(--bg-surface-alt)',
            color: 'var(--text-primary)',
            border: '1px solid var(--divider)',
            maxHeight: 120,
          }}
        />
        <button
          onClick={sendMessage}
          disabled={!text.trim() || sending}
          aria-label={t('send')}
          className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-opacity hover:opacity-80 disabled:opacity-40"
          style={{ backgroundColor: 'var(--accent-orange)', color: 'white' }}
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}
