'use client';

import { useState, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useQuery, useMutation } from '@tanstack/react-query';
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

interface ServiceDetail {
  id: string;
  name?: string;
  title?: string;
  category_id?: string;
  categoryId?: string;
  price: number | null;
  description: string;
  images?: Array<string | { imageUrl?: string; url?: string }>;
  status: string;
}

export default function EditServicePage() {
  const t = useTranslations('companyDashboard');
  const locale = useLocale();
  const router = useRouter();
  const { id } = useParams<{ id: string }>();

  const [name, setName] = useState<string | null>(null);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [price, setPrice] = useState<string | null>(null);
  const [description, setDescription] = useState<string | null>(null);
  const [newImages, setNewImages] = useState<File[]>([]);
  const [newPreviews, setNewPreviews] = useState<string[]>([]);
  const [existingImages, setExistingImages] = useState<string[] | null>(null);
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

  const { data: svcData, isLoading } = useQuery<ServiceDetail>({
    queryKey: ['service-edit', id],
    queryFn: async () => {
      const { data } = await apiClient.get(`/services/${id}`);
      return data;
    },
    enabled: !!id,
    staleTime: 0,
    refetchOnMount: true,
  });

  const serviceImages = (svcData?.images ?? [])
    .map((image) => typeof image === 'string' ? image : image.imageUrl ?? image.url ?? '')
    .filter(Boolean);
  const formName = name ?? svcData?.name ?? svcData?.title ?? '';
  const formCategoryId = categoryId ?? svcData?.category_id ?? svcData?.categoryId ?? '';
  const formPrice = price ?? (svcData?.price != null ? String(svcData.price) : '');
  const formDescription = description ?? svcData?.description ?? '';
  const displayedExistingImages = existingImages ?? serviceImages;

  const saveMutation = useMutation({
    mutationFn: async () => {
      const formData = new FormData();
      formData.append('name', formName);
      formData.append('category_id', formCategoryId);
      if (formPrice) formData.append('price', formPrice);
      formData.append('description', formDescription);
      displayedExistingImages.forEach((url) => formData.append('existing_images', url));
      newImages.forEach((img) => formData.append('images', img));
      await apiClient.patch(`/services/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    },
    onSuccess: () => router.replace('/company/dashboard/services'),
    onError: (err: unknown) => setError(err instanceof Error ? err.message : 'Failed to save'),
  });

  const handleImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    setNewImages((p) => [...p, ...files].slice(0, 5 - displayedExistingImages.length));
    files.forEach((f) => {
      const reader = new FileReader();
      reader.onload = (ev) => setNewPreviews((p) => [...p, ev.target?.result as string].slice(0, 5 - displayedExistingImages.length));
      reader.readAsDataURL(f);
    });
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={28} className="animate-spin" style={{ color: 'var(--accent-orange)' }} />
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button onClick={() => router.back()} className="p-2 rounded-lg hover:opacity-80" style={{ color: 'var(--text-secondary)' }}>
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('editService')}</h1>
      </div>

      <div className="rounded-2xl p-6 flex flex-col gap-5" style={{ backgroundColor: 'var(--bg-surface)' }}>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{t('serviceNameLabel')}</label>
          <input value={formName} onChange={(e) => setName(e.target.value)} placeholder={t('serviceNamePlaceholder')} style={inputStyle} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{t('categoryLabel')}</label>
          <select value={formCategoryId} onChange={(e) => setCategoryId(e.target.value)} style={{ ...inputStyle, appearance: 'none' as const }}>
            <option value="">—</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{categoryLabel(c, locale)}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{t('priceLabel')}</label>
          <input type="number" min="0" step="0.01" value={formPrice} onChange={(e) => setPrice(e.target.value)} placeholder="0.00" style={inputStyle} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{t('descriptionLabel')}</label>
          <textarea value={formDescription} onChange={(e) => setDescription(e.target.value)} placeholder={t('descriptionPlaceholder')} rows={4}
            style={{ ...inputStyle, height: 'auto', padding: '12px 16px', resize: 'none' as const }}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{t('imagesLabel')}</label>
          <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={handleImages} />
          <div className="flex flex-wrap gap-2">
            {displayedExistingImages.map((src, i) => (
              <div key={`ex-${i}`} className="relative w-20 h-20 rounded-xl overflow-hidden">
                <img src={src} alt="" className="w-full h-full object-cover" />
                <button type="button" onClick={() => setExistingImages(displayedExistingImages.filter((_, j) => j !== i))}
                  className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(0,0,0,0.6)', color: 'white' }}>
                  <X size={10} />
                </button>
              </div>
            ))}
            {newPreviews.map((src, i) => (
              <div key={`new-${i}`} className="relative w-20 h-20 rounded-xl overflow-hidden">
                <img src={src} alt="" className="w-full h-full object-cover" />
                <button type="button"
                  onClick={() => { setNewImages((p) => p.filter((_, j) => j !== i)); setNewPreviews((p) => p.filter((_, j) => j !== i)); }}
                  className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(0,0,0,0.6)', color: 'white' }}>
                  <X size={10} />
                </button>
              </div>
            ))}
            {(displayedExistingImages.length + newImages.length) < 5 && (
              <button type="button" onClick={() => fileRef.current?.click()}
                className="w-20 h-20 rounded-xl border-2 border-dashed flex items-center justify-center hover:opacity-80"
                style={{ borderColor: 'var(--divider)', color: 'var(--text-secondary)' }}>
                <Upload size={20} />
              </button>
            )}
          </div>
        </div>

        {error && <p className="text-sm" style={{ color: 'var(--error)' }}>{error}</p>}

        <button
          type="button"
          onClick={() => saveMutation.mutate()}
          disabled={saveMutation.isPending}
          className="flex items-center justify-center gap-2 font-semibold text-white rounded-full transition-opacity hover:opacity-90 disabled:opacity-60"
          style={{ height: 52, backgroundColor: 'var(--accent-orange)' }}
        >
          {saveMutation.isPending && <Loader2 size={18} className="animate-spin" />}
          {saveMutation.isPending ? t('savingService') : t('saveService')}
        </button>
      </div>
    </div>
  );
}
