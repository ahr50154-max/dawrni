'use client';

import { useState } from 'react';
import { FilterSidebar } from './FilterSidebar';
import type { Category, ServiceFilters } from '@/types';

interface MobileFilterSheetProps {
  categories: Category[];
  initialFilters: ServiceFilters;
  trigger: React.ReactNode;
}

export function MobileFilterSheet({ categories, initialFilters, trigger }: MobileFilterSheetProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <span onClick={() => setOpen(true)} className="contents">{trigger}</span>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end"
          style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full rounded-t-2xl overflow-y-auto"
            style={{ backgroundColor: 'var(--bg-surface)', maxHeight: '85dvh', padding: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag handle */}
            <div className="flex justify-center mb-4">
              <div className="w-10 h-1 rounded-full" style={{ backgroundColor: 'var(--divider)' }} />
            </div>
            <FilterSidebar
              categories={categories}
              initialFilters={initialFilters}
              inline={false}
              onClose={() => setOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}
