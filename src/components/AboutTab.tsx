import { TECHNICAL_PILLARS } from '../data/pillars';
import { PROFILE } from '../data/profile';
import { useI18n } from '../i18n/I18nContext';

export function AboutTab() {
  const { locale, t } = useI18n();

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
          <h2 className="text-base sm:text-lg font-medium text-[var(--text-primary)]">
            {PROFILE.name}
          </h2>
          <p className="text-xs text-[var(--text-muted)]">
            {PROFILE.education.degree[locale]} · {PROFILE.education.institution} (
            {PROFILE.education.expectedGraduation[locale]})
          </p>
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)]/75 px-3.5 py-2.5 space-y-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
            <span className="text-xs sm:text-sm font-medium text-[var(--text-primary)]">
              {PROFILE.education.certificate.title[locale]}
            </span>
            <span className="text-[11px] font-medium text-[var(--accent-highlight)]">
              {PROFILE.education.certificate.institution}
            </span>
          </div>
          <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
            {PROFILE.education.certificate.coursework[locale]}
          </p>
        </div>

        <p className="border-l-2 border-[var(--accent-primary)] pl-3 py-0.5 text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
          <span aria-hidden="true" className="text-[var(--accent-primary)] mr-1.5">
            &gt;
          </span>
          {PROFILE.tagline[locale]}
        </p>
      </div>

      <section aria-label={t.about.bioSection} className="space-y-2.5">
        <h3 className="text-xs uppercase tracking-wider text-[var(--text-subtle)]">
          {t.about.bioSection}
        </h3>
        <div className="space-y-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          {PROFILE.bio[locale].map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section aria-label={t.about.pillarsSection} className="space-y-3">
        <h3 className="text-xs uppercase tracking-wider text-[var(--text-subtle)]">
          {t.about.pillarsSection}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TECHNICAL_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5 space-y-2"
            >
              <div className="flex items-baseline gap-2">
                <span className="text-[11px] font-medium text-[var(--accent-highlight)]">
                  {pillar.index}
                </span>
                <h4 className="text-xs sm:text-sm font-medium text-[var(--text-primary)]">
                  {pillar.title[locale]}
                </h4>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {pillar.summary[locale]}
              </p>
              <p className="text-[11px] text-[var(--text-muted)] pt-1 border-t border-[var(--border)]/60">
                {pillar.stackLine}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section aria-label={t.about.interestsSection} className="space-y-3">
        <h3 className="text-xs uppercase tracking-wider text-[var(--text-subtle)]">
          {t.about.interestsSection}
        </h3>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)]/70 p-4 space-y-3">
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            {PROFILE.interests.summary[locale]}
          </p>

          {PROFILE.interests.currentlyPlaying.length > 0 && (
            <div className="border-t border-[var(--border)]/60 pt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[var(--accent-highlight)] mr-1">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent-highlight)]"
                />
                {t.about.currentlyPlayingLabel}
              </span>
              {PROFILE.interests.currentlyPlaying.map((game) => (
                <span
                  key={game}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg)]/80 px-2.5 py-1 text-xs text-[var(--text-primary)]"
                >
                  {game}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
