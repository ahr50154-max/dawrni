'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function SearchBar({ defaultKeyword = '', defaultCity = '' }: { defaultKeyword?: string; defaultCity?: string }) {
  const t = useTranslations('searchBar');
  const router = useRouter();
  const [keyword, setKeyword] = useState(defaultKeyword);
  const [city, setCity] = useState(defaultCity);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword) params.set('q', keyword);
    if (city) params.set('city', city);
    router.push(`/services?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-2 w-full"
      role="search"
    >
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder={t('keywordPlaceholder')}
        className="flex-1 px-4 rounded-lg text-sm outline-none"
        style={{
          height: 52,
          backgroundColor: 'var(--bg-surface-alt)',
          color: 'var(--text-primary)',
          border: '1px solid var(--divider)',
        }}
        onFocus={(e) => (e.currentTarget.style.border = '1px solid var(--accent-orange)')}
        onBlur={(e) => (e.currentTarget.style.border = '1px solid var(--divider)')}
      />
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder={t('cityPlaceholder')}
        className="sm:w-40 px-4 rounded-lg text-sm outline-none"
        style={{
          height: 52,
          backgroundColor: 'var(--bg-surface-alt)',
          color: 'var(--text-primary)',
          border: '1px solid var(--divider)',
        }}
        onFocus={(e) => (e.currentTarget.style.border = '1px solid var(--accent-orange)')}
        onBlur={(e) => (e.currentTarget.style.border = '1px solid var(--divider)')}
      />
      <button
        type="submit"
        className="flex items-center justify-center gap-2 px-6 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90"
        style={{ height: 52, backgroundColor: 'var(--accent-orange)', minWidth: 120 }}
      >
        <Search size={16} />
        {t('searchButton')}
      </button>
    </form>
  );
}
