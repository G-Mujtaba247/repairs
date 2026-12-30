import { ClipboardCheck, Search, Wrench } from 'lucide-react';

const icons = [Wrench, Search, ClipboardCheck];

const HowItWorksSection = ({ content }) => (
  <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-6xl">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {content.title}
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">{content.description}</p>
      </div>
      <ol className="grid gap-5 md:grid-cols-3">
        {content.steps.map((step, index) => {
          const Icon = icons[index];
          return (
            <li
              key={step.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="mb-2 text-sm font-semibold text-primary">
                Step {index + 1}
              </p>
              <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);

export default HowItWorksSection;
