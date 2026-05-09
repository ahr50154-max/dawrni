'use client';

import { useQuery } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { apiClient } from '@/lib/api/client';
import { ConversationList, type Conversation } from '@/components/chat/ConversationList';

export default function CompanyChatListPage() {
  const t = useTranslations('chat');

  const { data: conversations = [] } = useQuery<Conversation[]>({
    queryKey: ['company-conversations'],
    queryFn: async () => {
      const { data } = await apiClient.get('/conversations');
      return Array.isArray(data) ? data : [];
    },
  });

  return (
    <div className="h-[calc(100vh-8rem)]">
      <div className="lg:hidden h-full">
        <ConversationList conversations={conversations} basePath="/company/dashboard/chat" />
      </div>
      <div className="hidden lg:flex h-full rounded-xl overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)' }}>
        <div className="w-80 shrink-0">
          <ConversationList conversations={conversations} basePath="/company/dashboard/chat" />
        </div>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t('selectConversation')}</p>
        </div>
      </div>
    </div>
  );
}
