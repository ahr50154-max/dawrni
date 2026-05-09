'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Loader2, CheckCircle2, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';
import { apiClient } from '@/lib/api/client';
import { formatDate } from '@/lib/utils/format-date';
import { useAuth } from '@/providers/AuthProvider';

interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  city?: string;
  preferred_language?: string;
  created_at: string;
  email_verified?: boolean;
}

export default function ProfilePage() {
  const t = useTranslations('dashboard');
  const { user } = useAuth();

  const { data: profile, isLoading, refetch } = useQuery<UserProfile>({
    queryKey: ['user-profile'],
    queryFn: async () => {
      const { data } = await apiClient.get('/users/profile');
      return data;
    },
  });

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [formInit, setFormInit] = useState(false);

  if (profile && !formInit) {
    setFullName(profile.full_name ?? '');
    setPhone(profile.phone ?? '');
    setCity(profile.city ?? '');
    setFormInit(true);
  }

  const saveMutation = useMutation({
    mutationFn: () => apiClient.put('/users/profile', { full_name: fullName, phone, city }),
    onSuccess: () => { toast.success('Profile updated'); refetch(); },
    onError: () => toast.error('Failed to update profile'),
  });

  // Change password
  const [showPwForm, setShowPwForm] = useState(false);
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [pwError, setPwError] = useState('');

  const changePwMutation = useMutation({
    mutationFn: () => apiClient.put('/users/password', { current_password: currentPw, new_password: newPw }),
    onSuccess: () => { toast.success('Password changed'); setShowPwForm(false); setCurrentPw(''); setNewPw(''); setConfirmPw(''); },
    onError: () => toast.error('Failed to change password'),
  });

  const handleChangePw = () => {
    if (newPw !== confirmPw) { setPwError('Passwords do not match'); return; }
    if (newPw.length < 8) { setPwError('At least 8 characters required'); return; }
    setPwError('');
    changePwMutation.mutate();
  };

  // Delete account
  const [showDelete, setShowDelete] = useState(false);
  const [deleteGate, setDeleteGate] = useState('');

  const deleteMutation = useMutation({
    mutationFn: () => apiClient.delete('/users/account'),
    onSuccess: () => { toast.success('Account deleted'); window.location.href = '/'; },
    onError: () => toast.error('Failed to delete account'),
  });

  const inputStyle = {
    height: 44,
    backgroundColor: 'var(--bg-surface-alt)',
    color: 'var(--text-primary)',
    border: '1px solid var(--divider)',
    borderRadius: 10,
    padding: '0 14px',
    fontSize: 14,
    outline: 'none',
    width: '100%',
  };

  return (
    <div className="max-w-2xl flex flex-col gap-5">
      <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('profile')}</h1>

      {isLoading ? (
        <div className="flex justify-center py-8">
          <Loader2 size={28} className="animate-spin" style={{ color: 'var(--accent-orange)' }} />
        </div>
      ) : (
        <>
          {/* Profile info */}
          <div className="rounded-xl p-5 flex flex-col gap-4" style={{ backgroundColor: 'var(--bg-surface)' }}>
            <h2 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{t('editProfile')}</h2>

            {[
              { label: t('fullName'), value: fullName, set: setFullName, type: 'text' },
              { label: t('phone'), value: phone, set: setPhone, type: 'tel' },
              { label: t('city'), value: city, set: setCity, type: 'text' },
            ].map(({ label, value, set, type }) => (
              <div key={label} className="flex flex-col gap-1">
                <label className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>{label}</label>
                <input type={type} value={value} onChange={(e) => (set as (v: string) => void)(e.target.value)} style={inputStyle} />
              </div>
            ))}

            {/* Email (read-only) */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>{t('email')}</label>
              <div className="flex items-center gap-2">
                <input type="email" value={profile?.email ?? user?.email ?? ''} readOnly style={{ ...inputStyle, opacity: 0.6, cursor: 'default' }} />
                {profile?.email_verified && (
                  <CheckCircle2 size={18} style={{ color: 'var(--success)' }} />
                )}
              </div>
            </div>

            {profile && (
              <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {t('memberSince')}: {formatDate(profile.created_at)}
              </div>
            )}

            <button
              onClick={() => saveMutation.mutate()}
              disabled={saveMutation.isPending}
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
              style={{ backgroundColor: 'var(--accent-orange)' }}
            >
              {saveMutation.isPending && <Loader2 size={14} className="animate-spin" />}
              {t('saveChanges')}
            </button>
          </div>

          {/* Change password */}
          <div className="rounded-xl p-5 flex flex-col gap-3" style={{ backgroundColor: 'var(--bg-surface)' }}>
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{t('changePassword')}</h2>
              <button onClick={() => setShowPwForm((v) => !v)} className="text-xs" style={{ color: 'var(--accent-orange)' }}>
                {showPwForm ? 'Cancel' : 'Change'}
              </button>
            </div>
            {showPwForm && (
              <>
                {[
                  { label: t('currentPassword'), value: currentPw, set: setCurrentPw },
                  { label: t('newPassword'), value: newPw, set: setNewPw },
                  { label: t('confirmNewPassword'), value: confirmPw, set: setConfirmPw },
                ].map(({ label, value, set }) => (
                  <div key={label} className="flex flex-col gap-1">
                    <label className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>{label}</label>
                    <input type="password" value={value} onChange={(e) => (set as (v: string) => void)(e.target.value)} style={inputStyle} />
                  </div>
                ))}
                {pwError && <p className="text-xs" style={{ color: 'var(--error)' }}>{pwError}</p>}
                <button
                  onClick={handleChangePw}
                  disabled={changePwMutation.isPending}
                  className="py-2.5 rounded-lg text-sm font-medium text-white disabled:opacity-60"
                  style={{ backgroundColor: 'var(--accent-orange)' }}
                >
                  {t('saveChanges')}
                </button>
              </>
            )}
          </div>

          {/* Danger zone */}
          <div className="rounded-xl p-5 flex flex-col gap-3" style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--error)' }}>
            <div className="flex items-center gap-2">
              <AlertTriangle size={16} style={{ color: 'var(--error)' }} />
              <h2 className="font-semibold text-sm" style={{ color: 'var(--error)' }}>{t('deleteAccount')}</h2>
            </div>
            {!showDelete ? (
              <button
                onClick={() => setShowDelete(true)}
                className="text-sm font-medium self-start hover:underline"
                style={{ color: 'var(--error)' }}
              >
                {t('deleteAccount')}
              </button>
            ) : (
              <>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{t('deleteAccountWarning')}</p>
                <input
                  type="text"
                  value={deleteGate}
                  onChange={(e) => setDeleteGate(e.target.value)}
                  placeholder={t('deleteAccountGate')}
                  style={inputStyle}
                />
                <button
                  onClick={() => deleteMutation.mutate()}
                  disabled={deleteGate !== 'DELETE' || deleteMutation.isPending}
                  className="py-2.5 rounded-lg text-sm font-medium text-white disabled:opacity-40"
                  style={{ backgroundColor: 'var(--error)' }}
                >
                  {t('deleteAccount')}
                </button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
