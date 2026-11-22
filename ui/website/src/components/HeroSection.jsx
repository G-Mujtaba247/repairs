import { Laptop, Smartphone, Wrench } from 'lucide-react';
import { Link } from 'react-router';

const HeroSection = ({ content, onSecondaryAction }) => (
  <section className="bg-gradient-to-br from-primary/5 via-background to-primary/10 px-4 py-16 dark:from-background dark:via-background dark:to-background sm:px-6 sm:py-20 lg:px-8">
    <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
      <div className="space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
          RepairHub
        </p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          {content.title}
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {content.subtitle}
        </p>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Link
            to={content.primaryHref}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {content.primaryAction}
          </Link>
          <button
            type="button"
            onClick={onSecondaryAction}
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-border bg-background px-6 py-3 font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {content.secondaryAction}
          </button>
        </div>
      </div>

      <div
        className="mx-auto grid w-full max-w-sm grid-cols-3 gap-3 sm:max-w-md sm:gap-4"
        aria-hidden="true"
      >
        {[Smartphone, Laptop, Wrench].map((Icon, index) => (
          <div
            key={index}
            className={`flex aspect-square items-center justify-center rounded-2xl border border-border bg-card shadow-sm ${
              index === 1 ? 'sm:translate-y-8' : ''
            }`}
          >
            <Icon className="h-10 w-10 text-primary sm:h-14 sm:w-14" strokeWidth={1.5} />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HeroSection;
