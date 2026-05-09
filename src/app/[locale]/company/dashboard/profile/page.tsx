'use client';

import { useState, useRef, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { Upload, X, Loader2, Check } from 'lucide-react';
import { apiClient } from '@/lib/api/client';

interface CompanyProfile {
  id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  country: string;
  logo_url?: string;
}

export default function CompanyProfilePage() {
  const t = useTranslations('companyDashboard');

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const { data: profile } = useQuery<CompanyProfile>({
    queryKey: ['company-profile'],
    queryFn: async () => {
      const { data } = await apiClient.get('/companies/me');
      return data;
    },
  });

  useEffect(() => {
    if (profile) {
      setName(profile.name ?? '');
      setDescription(profile.description ?? '');
      setAddress(profile.address ?? '');
      setCity(profile.city ?? '');
      setCountry(profile.country ?? '');
      if (profile.logo_url) setLogoPreview(profile.logo_url);
    }
  }, [profile]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('description', description);
      formData.append('address', address);
      formData.append('city', city);
      formData.append('country', country);
      if (logoFile) formData.append('logo', logoFile);
      await apiClient.patch('/companies/me', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    },
    onSuccess: () => { setSaved(true); setTimeout(() => setSaved(false), 3000); },
    onError: (err: unknown) => setError(err instanceof Error ? err.message : 'Failed to save'),
  });

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setLogoPreview(ev.target?.result as string);
    reader.readAsDataURL(file);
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
      <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('profile')}</h1>

      <div className="rounded-2xl p-6 flex flex-col gap-5" style={{ backgroundColor: 'var(--bg-surface)' }}>
        {/* Logo */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{t('logoLabel')}</label>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleLogoChange} />
          <div className="flex items-center gap-4">
            <div
              className="w-20 h-20 rounded-xl overflow-hidden flex items-center justify-center"
              style={{ backgroundColor: 'var(--bg-surface-alt)' }}
            >
              {logoPreview
                ? <img src={logoPreview} alt="logo" className="w-full h-full object-cover" />
                : <span className="text-2xl font-bold" style={{ color: 'var(--text-secondary)' }}>{name[0]?.toUpperCase() ?? 'C'}</span>
              }
            </div>
            <div className="flex flex-col gap-2">
              <button type="button" onClick={() => fileRef.current?.click()}
                className="flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-full hover:opacity-80"
                style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--text-primary)' }}>
                <Upload size={14} /> {t('changeLogo')}
              </button>
              {logoPreview && (
                <button type="button" onClick={() => { setLogoFile(null); setLogoPreview(null); }}
                  className="flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-full hover:opacity-80"
                  style={{ color: 'var(--error)' }}>
                  <X size={14} /> Remove
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{t('companyNameLabel')}</label>
          <input value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{t('descLabel')}</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4}
            style={{ ...inputStyle, height: 'auto', padding: '12px 16px', resize: 'none' as const }} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{t('addressLabel')}</label>
          <input value={address} onChange={(e) => setAddress(e.target.value)} style={inputStyle} />
        </div>

        <div className="flex gap-3">
          <div className="flex flex-col gap-1.5 flex-1">
            <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{t('cityLabel')}</label>
            <input value={city} onChange={(e) => setCity(e.target.value)} style={inputStyle} />
          </div>
          <div className="flex flex-col gap-1.5 w-24">
            <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{t('countryLabel')}</label>
            <input value={country} onChange={(e) => setCountry(e.target.value)} maxLength={2} style={inputStyle} />
          </div>
        </div>

        {error && <p className="text-sm" style={{ color: 'var(--error)' }}>{error}</p>}

        <button
          type="button"
          onClick={() => saveMutation.mutate()}
          disabled={saveMutation.isPending}
          className="flex items-center justify-center gap-2 font-semibold text-white rounded-full transition-opacity hover:opacity-90 disabled:opacity-60"
          style={{ height: 52, backgroundColor: saved ? '#22c55e' : 'var(--accent-orange)' }}
        >
          {saveMutation.isPending && <Loader2 size={18} className="animate-spin" />}
          {saved ? <><Check size={18} /> {t('profileSaved')}</> : t('saveProfile')}
        </button>
      </div>
    </div>
  );
}
