import Link from 'next/link';
import { ArrowLeft, FileText, List } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface FooterInfoPageProps {
  title: string;
  intro: string;
  sections: Array<{ heading: string; body: string }>;
}

export function FooterInfoPage({ title, intro, sections }: FooterInfoPageProps) {
  const tCommon = useTranslations('common');
  const tInfo = useTranslations('infoPage');

  return (
    <main className="container py-8 md:py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-btn px-3 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-subtle hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {tCommon('goHome')}
        </Link>

        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-6">
          <header className="rounded-card border border-border bg-bg-card p-5 shadow-sm md:p-8 lg:col-span-2">
            <div className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary-100 text-primary-700 dark:bg-primary-950/40 dark:text-primary-300">
                <FileText aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary-700 dark:text-primary-300">
                  {tInfo('eyebrow')}
                </p>
                <h1 className="mt-2 text-2xl font-bold leading-tight text-text-primary md:text-3xl">
                  {title}
                </h1>
                <p className="mt-3 max-w-3xl leading-relaxed text-text-secondary">{intro}</p>
              </div>
            </div>
          </header>

          <aside className="self-start rounded-card border border-border bg-bg-card p-4 md:p-5 lg:sticky lg:top-24 lg:col-start-2 lg:row-start-2">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-text-primary">
              <List aria-hidden="true" className="size-4 text-primary-700" />
              {tInfo('contentsTitle')}
            </h2>
            <nav aria-label={tInfo('contentsTitle')}>
              <ol className="space-y-1">
                {sections.map((section, index) => (
                  <li key={section.heading}>
                    <a
                      href={`#info-section-${index + 1}`}
                      className="flex min-h-11 items-center gap-3 rounded-btn px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-bg-subtle hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
                    >
                      <span className="text-xs font-semibold tabular-nums text-text-disabled">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{section.heading}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <article className="space-y-4 lg:col-start-1 lg:row-start-2">
            {sections.map((section, index) => (
              <section
                key={section.heading}
                id={`info-section-${index + 1}`}
                className="scroll-mt-24 rounded-card border border-border bg-bg-card p-5 md:p-7"
              >
                <h2 className="flex items-start gap-3 text-lg font-semibold leading-snug text-text-primary md:text-xl">
                  <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-50 text-sm font-semibold tabular-nums text-primary-700 dark:bg-primary-950/40 dark:text-primary-300">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{section.heading}</span>
                </h2>
                <div className="mt-4 space-y-4 pl-0 leading-7 text-text-secondary md:pl-11">
                  {section.body.split('\n\n').map((paragraph, paragraphIndex) => (
                    <p key={`${section.heading}-${paragraphIndex}`}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </article>
        </div>
      </div>
    </main>
  );
}
