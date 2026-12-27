import CategoryIcon from './CategoryIcon';

const ServiceCard = ({ categoryId, icon, title, description, issues = [], requestLabel, onBook }) => {
  return (
    <article className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
        {categoryId ? (
          <CategoryIcon categoryId={categoryId} className="h-6 w-6" />
        ) : (
          <span className="text-2xl" aria-hidden="true">{icon}</span>
        )}
      </div>
      <h3 className="mb-2 text-lg font-semibold tracking-tight text-foreground">{title}</h3>
      <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{description}</p>

      {issues.length > 0 && (
        <div className="mb-6">
          <p className="mb-2 text-xs font-semibold text-foreground">Common issues</p>
          <ul className="flex flex-wrap gap-1.5">
            {issues.slice(0, 3).map((issue) => (
              <li key={issue} className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                {issue}
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        type="button"
        onClick={onBook}
        className="mt-auto min-h-11 w-full rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        {requestLabel}
      </button>
    </article>
  );
};

export default ServiceCard;
