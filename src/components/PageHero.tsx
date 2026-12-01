import { ArchitecturePlaceholder } from './ArchitecturePlaceholder';

type PageHeroProps = { eyebrow: string; title: string; description?: string; variant?: number };

export function PageHero({ eyebrow, title, description, variant = 0 }: PageHeroProps) {
  return (
    <section className="page-hero">
      <ArchitecturePlaceholder className="page-hero-art" label="Approved studio photography pending" variant={variant} />
      <div className="page-hero-copy page-gutter">
        <span className="eyebrow light-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  );
}
