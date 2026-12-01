'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { Calendar, FolderKanban, MapPin } from 'lucide-react';
import {
  ReferenceCategory,
  ReferenceProject,
  referenceCategoryLabels,
} from '@/lib/types';
import { cn } from '@/lib/utils';
import { CtaButton } from './cta-button';

type FilterValue = 'all' | ReferenceCategory;

const filterOptions: Array<{ value: FilterValue; label: string }> = [
  { value: 'all', label: 'Összes' },
  { value: 'lakossagi', label: referenceCategoryLabels.lakossagi },
  { value: 'halozatfelujitas', label: referenceCategoryLabels.halozatfelujitas },
  { value: 'eloszto', label: referenceCategoryLabels.eloszto },
  { value: 'ceges', label: referenceCategoryLabels.ceges },
];

function formatDate(dateString: string | null): string | null {
  if (!dateString) return null;
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat('hu-HU', { year: 'numeric', month: 'long' }).format(date);
}

export function ReferencesGrid({ projects }: { projects: ReferenceProject[] }) {
  const [activeCategory, setActiveCategory] = useState<FilterValue>('all');

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [projects, activeCategory]);

  if (projects.length === 0) {
    return (
      <div className="rounded-lg border border-brand-divider bg-brand-card p-8 text-center sm:p-12">
        <FolderKanban className="mx-auto h-10 w-10 text-brand-yellow" aria-hidden />
        <h2 className="mt-4 text-xl font-semibold">Referenciáink feltöltés alatt állnak</h2>
        <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-muted">
          Weboldalunkon kizárólag valós, lezárt kivitelezési munkáinkat mutatjuk be. A dokumentált
          projektek hamarosan elérhetők lesznek. Addig is kérjen egyedi ajánlatot elektromos
          feladatára!
        </p>
        <div className="mt-6">
          <CtaButton href="/kapcsolat">Ajánlatot kérek</CtaButton>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Referenciák szűrése kategória szerint"
      >
        {filterOptions.map((option) => {
          const isActive = activeCategory === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setActiveCategory(option.value)}
              aria-pressed={isActive}
              className={cn(
                'rounded-md border px-4 py-2 text-sm font-semibold transition-colors',
                isActive
                  ? 'border-brand-yellow bg-brand-yellow text-brand-navy'
                  : 'border-brand-divider bg-brand-card text-foreground hover:border-brand-yellow/60 hover:text-brand-yellow'
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-lg border border-brand-divider bg-brand-card p-8 text-center">
          <p className="text-brand-muted">
            Ebben a kategóriában jelenleg nincs megjeleníthető referencia.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => {
            const formattedDate = formatDate(project.completed_at);
            return (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-lg border border-brand-divider bg-brand-card"
              >
                {project.image_url && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-brand-divider bg-brand-navy2">
                    <Image
                      src={project.image_url}
                      alt={project.image_alt || project.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <span className="inline-block w-fit rounded border border-brand-divider bg-brand-navy2 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-brand-yellow">
                    {referenceCategoryLabels[project.category]}
                  </span>
                  <h2 className="mt-3 text-xl font-semibold leading-snug">{project.title}</h2>
                  <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-brand-muted">
                    {project.description}
                  </p>
                  {(project.location || formattedDate) && (
                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-brand-divider pt-4 text-xs text-brand-muted">
                      {project.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-brand-yellow" aria-hidden />
                          {project.location}
                        </span>
                      )}
                      {formattedDate && (
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-brand-yellow" aria-hidden />
                          {formattedDate}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
