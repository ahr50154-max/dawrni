'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { formatDate } from '@/lib/utils/format-date';

export interface Conversation {
  id: string;
  other_party_name: string;
  other_party_avatar?: string | null;
  last_message?: string;
  last_message_at?: string;
  unread_count: number;
}

interface ConversationListProps {
  conversations: Conversation[];
  basePath: string; // e.g. /dashboard/chat
}

export function ConversationList({ conversations, basePath }: ConversationListProps) {
  const t = useTranslations('chat');
  const pathname = usePathname();
  const [q, setQ] = useState('');

  const filtered = conversations.filter((c) =>
    c.other_party_name.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div className="flex flex-col h-full" style={{ borderRight: '1px solid var(--divider)' }}>
      {/* Search */}
      <div className="p-3 border-b" style={{ borderColor: 'var(--divider)' }}>
        <div
          className="flex items-center gap-2 px-3 rounded-xl"
          style={{ backgroundColor: 'var(--bg-surface-alt)', height: 40 }}
        >
          <Search size={14} style={{ color: 'var(--text-secondary)' }} />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('searchConversations')}
            className="flex-1 text-sm outline-none bg-transparent"
            style={{ color: 'var(--text-primary)' }}
          />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {filtered.length === 0 ? (
          <p className="text-sm text-center py-8" style={{ color: 'var(--text-secondary)' }}>
            {t('noConversations')}
          </p>
        ) : (
          filtered.map((conv) => {
            const isActive = pathname.includes(conv.id);
            return (
              <Link
                key={conv.id}
                href={`${basePath}/${conv.id}`}
                className="flex items-center gap-3 px-4 py-3 transition-colors"
                style={isActive ? { backgroundColor: 'var(--accent-orange-soft)' } : {}}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                  style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--accent-orange)' }}
                >
                  {conv.other_party_name[0].toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                      {conv.other_party_name}
                    </p>
                    {conv.last_message_at && (
                      <p className="text-xs shrink-0 ml-2" style={{ color: 'var(--text-secondary)' }}>
                        {formatDate(conv.last_message_at)}
                      </p>
                    )}
                  </div>
                  {conv.last_message && (
                    <p className="text-xs truncate mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                      {conv.last_message}
                    </p>
                  )}
                </div>
                {conv.unread_count > 0 && (
                  <span
                    className="w-5 h-5 rounded-full text-xs flex items-center justify-center text-white font-bold shrink-0"
                    style={{ backgroundColor: 'var(--accent-orange)' }}
                  >
                    {conv.unread_count > 9 ? '9+' : conv.unread_count}
                  </span>
                )}
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}
