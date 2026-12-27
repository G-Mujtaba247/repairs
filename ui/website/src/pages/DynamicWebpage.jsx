import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import axios from 'axios';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import WebLayout from '../layouts/WebLayout';
import { DETAIL_WEBPAGE } from '../resources/server_apis';
import { Separator } from '@/components/ui/separator';
import Skeleton from '@/components/ui/Skeleton';
import NotFoundPage from '../components/NotFoundPage';
import { brand } from '../data/siteContent';
import { formatDate } from '../lib/formatters';

const DynamicWebpage = () => {
  const { slug } = useParams();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    const fetchPage = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await axios.get(`${DETAIL_WEBPAGE}/${slug}`);
        if (response.data?.status === true && response.data.webpage) {
          if (active) {
            setPage(response.data.webpage);
            document.title = response.data.webpage.title
              ? `${response.data.webpage.title} | ${brand.name}`
              : brand.name;
          }
        } else {
          throw new Error('Page not found');
        }
      } catch {
        if (active) {
          setError(true);
          setPage(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    if (slug) fetchPage();
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <WebLayout>
        <div className="mx-auto max-w-4xl space-y-6 px-4 py-14 sm:py-20" aria-label="Loading page content">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-12 w-3/4" />
          <Skeleton className="h-4 w-48" />
          <Separator />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      </WebLayout>
    );
  }

  if (error || !page) {
    return (
      <WebLayout>
        <NotFoundPage />
      </WebLayout>
    );
  }

  return (
    <WebLayout>
      <div className="flex flex-col items-center bg-background py-12 sm:py-16">
        <article className="w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <Link
              to="/"
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to home
            </Link>
          </nav>

          <header className="mb-8 space-y-4">
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
              {page.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              {(page.updatedAt || page.createdAt) && (
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <time dateTime={page.updatedAt || page.createdAt}>
                    Updated {formatDate(page.updatedAt || page.createdAt)}
                  </time>
                </div>
              )}
              {page.author && (
                <div className="flex items-center gap-1.5">
                  <User className="h-4 w-4" aria-hidden="true" />
                  <span>{page.author}</span>
                </div>
              )}
            </div>
          </header>

          <Separator className="my-8" />

          {page.featured_image && (
            <div className="mb-10 aspect-video w-full overflow-hidden rounded-2xl border border-border bg-muted shadow-sm">
              <img
                src={page.featured_image}
                alt={page.title || 'Featured image'}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          )}

          <div
            className="prose prose-zinc dark:prose-invert max-w-none leading-7 text-foreground/90 md:text-lg md:leading-8"
            dangerouslySetInnerHTML={{ __html: page.content || '<p>No content available.</p>' }}
          />
        </article>
      </div>
    </WebLayout>
  );
};

export default DynamicWebpage;
