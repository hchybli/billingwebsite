type LegalSection = {
  title: string;
  paragraphs: readonly string[];
};

type LegalPageContentProps = {
  title: string;
  lastUpdated: string;
  disclaimer: string;
  sections: readonly LegalSection[];
};

export function LegalPageContent({
  title,
  lastUpdated,
  disclaimer,
  sections,
}: LegalPageContentProps) {
  return (
    <>
      <section className="pb-section-sm pt-12 sm:pt-16 lg:pb-section lg:pt-20">
        <div className="container-content">
          <header className="mx-auto max-w-3xl">
            <h1 className="text-balance text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.035em] sm:text-display">
              {title}
            </h1>
            <p className="mt-4 text-caption text-foreground-subtle">
              Last updated: {lastUpdated}
            </p>
          </header>

          <aside className="mx-auto mt-8 max-w-3xl rounded-2xl border border-border bg-surface p-6 sm:p-7">
            <p className="text-body-sm leading-relaxed text-foreground-muted">
              {disclaimer}
            </p>
          </aside>

          <div className="prose-blog mx-auto mt-12 max-w-3xl sm:mt-14">
            {sections.map((section) => (
              <section key={section.title} className="mt-10 first:mt-0 sm:mt-12">
                <h2 className="!mt-0 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  {section.title}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
