import { Compass } from 'lucide-react';
import { NavLink } from 'react-router';
import { Button } from './ui/button';

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 py-24 text-center">
      <div className="mb-6 rounded-full bg-primary/10 p-4 text-primary" aria-hidden="true">
        <Compass className="h-10 w-10" />
      </div>
      <h1 className="mb-3 text-3xl font-bold tracking-tight text-foreground">Page not found</h1>
      <p className="mb-8 leading-relaxed text-muted-foreground">
        We couldn&apos;t find the page you&apos;re looking for. It may have been moved or removed.
      </p>
      <Button asChild size="lg">
        <NavLink to="/">Back to home</NavLink>
      </Button>
    </div>
  );
}
