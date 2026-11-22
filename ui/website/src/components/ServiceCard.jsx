const ServiceCard = ({ icon, title, description, issues = [], requestLabel, onBook }) => {
  return (
    <article className="flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-lg">
      <div className="mb-4 text-4xl" aria-hidden="true">{icon}</div>
      <h3 className="mb-2 text-xl font-bold text-foreground">{title}</h3>
      <p className="mb-4 text-sm text-muted-foreground">{description}</p>
      
      {issues.length > 0 && (
        <div className="mb-6">
          <p className="mb-2 text-xs font-semibold text-foreground">Common issues</p>
          <ul className="flex flex-wrap gap-2">
            {issues.slice(0, 3).map((issue, idx) => (
              <li key={idx} className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">
                {issue}
              </li>
            ))}
          </ul>
        </div>
      )}
      
      <button
        onClick={onBook}
        className="mt-auto min-h-11 w-full rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        {requestLabel}
      </button>
    </article>
  );
};

export default ServiceCard;
