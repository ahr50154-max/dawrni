'use client';

import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api/client';
import { ConversationList, type Conversation } from '@/components/chat/ConversationList';
import { ChatWindow } from '@/components/chat/ChatWindow';
import { useAuth } from '@/providers/AuthProvider';

export default function ChatThreadPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();

  const { data: conversations = [] } = useQuery<Conversation[]>({
    queryKey: ['conversations'],
    queryFn: async () => {
      const { data } = await apiClient.get('/conversations');
      return Array.isArray(data) ? data : [];
    },
  });

  const currentConv = conversations.find((c) => c.id === id);

  return (
    <div className="h-[calc(100vh-8rem)]">
      {/* Mobile: chat only */}
      <div className="lg:hidden h-full rounded-xl overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)' }}>
        {user && (
          <ChatWindow
            conversationId={id}
            currentUserId={user.id}
            otherPartyName={currentConv?.other_party_name ?? '...'}
          />
        )}
      </div>

      {/* Desktop: two-panel */}
      <div className="hidden lg:flex h-full rounded-xl overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)' }}>
        <div className="w-80 shrink-0">
          <ConversationList conversations={conversations} basePath="/dashboard/chat" />
        </div>
        <div className="flex-1">
          {user && (
            <ChatWindow
              conversationId={id}
              currentUserId={user.id}
              otherPartyName={currentConv?.other_party_name ?? '...'}
            />
          )}
        </div>
      </div>
    </div>
  );
}
