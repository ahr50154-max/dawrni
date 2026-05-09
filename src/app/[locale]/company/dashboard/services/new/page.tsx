'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { useLocale, useTranslations } from 'next-intl';
import { Upload, X, Loader2, ChevronLeft } from 'lucide-react';
import { apiClient } from '@/lib/api/client';

interface Category {
  id: string;
  nameEn?: string;
  nameDe?: string;
  name_en?: string;
  name_de?: string;
  children?: Category[];
}

function flattenCategories(categories: Category[]): Category[] {
  return categories.flatMap((category) => [
    category,
    ...flattenCategories(category.children ?? []),
  ]);
}

function categoryLabel(category: Category, locale: string): string {
  const english = category.nameEn ?? category.name_en ?? '';
  const german = category.nameDe ?? category.name_de ?? '';
  return locale === 'de' ? german || english : english || german;
}

export default function NewServicePage() {
  const t = useTranslations('companyDashboard');
  const locale = useLocale();
  const router = useRouter();

  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ['categories-raw'],
    queryFn: async () => {
      const { data } = await apiClient.get('/categories');
      const raw = Array.isArray(data) ? data : (data?.items ?? []);
      return flattenCategories(raw);
    },
  });

  const handleImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setImages((prev) => [...prev, ...files].slice(0, 5));
    files.forEach((f) => {
      const reader = new FileReader();
      reader.onload = (ev) => setPreviews((prev) => [...prev, ev.target?.result as string].slice(0, 5));
      reader.readAsDataURL(f);
    });
  };

  const removeImage = (index: number) => {
    setImages((p) => p.filter((_, i) => i !== index));
    setPreviews((p) => p.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !categoryId) { setError(t('serviceNameLabel') + ' & ' + t('categoryLabel') + ' required'); return; }
    setLoading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('category_id', categoryId);
      if (price) formData.append('price', price);
      formData.append('description', description);
      images.forEach((img) => formData.append('images', img));
      await apiClient.post('/services', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      router.replace('/company/dashboard/services');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save service');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    height: 52,
    backgroundColor: 'var(--bg-surface-alt)',
    color: 'var(--text-primary)',
    border: '1px solid var(--divider)',
    borderRadius: 12,
    padding: '0 16px',
    fontSize: 14,
    outline: 'none',
    width: '100%',
  };

  return (
    <div className="max-w-xl mx-auto flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button onClick={() => router.back()} className="p-2 rounded-lg hover:opacity-80" style={{ color: 'var(--text-secondary)' }}>
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('addService')}</h1>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl p-6 flex flex-col gap-5" style={{ backgroundColor: 'var(--bg-surface)' }}>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{t('serviceNameLabel')}</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t('serviceNamePlaceholder')} style={inputStyle} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{t('categoryLabel')}</label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            style={{ ...inputStyle, appearance: 'none' as const }}
          >
            <option value="">—</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{categoryLabel(c, locale)}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{t('priceLabel')}</label>
          <input type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0.00" style={inputStyle} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{t('descriptionLabel')}</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={t('descriptionPlaceholder')}
            rows={4}
            style={{ ...inputStyle, height: 'auto', padding: '12px 16px', resize: 'none' as const }}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{t('imagesLabel')}</label>
          <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={handleImages} />
          <div className="flex flex-wrap gap-2">
            {previews.map((src, i) => (
              <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden">
                <img src={src} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(0,0,0,0.6)', color: 'white' }}
                >
                  <X size={10} />
                </button>
              </div>
            ))}
            {images.length < 5 && (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="w-20 h-20 rounded-xl border-2 border-dashed flex items-center justify-center hover:opacity-80"
                style={{ borderColor: 'var(--divider)', color: 'var(--text-secondary)' }}
              >
                <Upload size={20} />
              </button>
            )}
          </div>
        </div>

        {error && <p className="text-sm" style={{ color: 'var(--error)' }}>{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-2 font-semibold text-white rounded-full transition-opacity hover:opacity-90 disabled:opacity-60"
          style={{ height: 52, backgroundColor: 'var(--accent-orange)' }}
        >
          {loading && <Loader2 size={18} className="animate-spin" />}
          {loading ? t('savingService') : t('saveService')}
        </button>
      </form>
    </div>
  );
}
