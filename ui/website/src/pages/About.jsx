import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router';
import axios from 'axios';
import { ArrowRight, Search, Wrench } from 'lucide-react';
import WebLayout from '../layouts/WebLayout';
import { aboutContent } from '../data/siteContent';
import { ABOUTUS_DETAIL } from '../resources/server_apis';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Skeleton from '@/components/ui/Skeleton';

const About = () => {
  const [about, setAbout] = useState(null);
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAbout = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(ABOUTUS_DETAIL);
      const entry = response.data?.aboutUs?.[0];
      if (!response.data?.status || !entry) {
        throw new Error('About information is not available right now.');
      }

      setAbout(entry);
      setFeatures(Array.isArray(entry.features) ? entry.features : []);
    } catch {
      setError('Some company details could not be loaded. The available service information is shown below.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAbout();
  }, [fetchAbout]);

  return (
    <WebLayout>
      <div className="bg-background text-foreground">
        <section className="bg-gradient-to-br from-primary/5 via-background to-primary/10 px-4 py-16 text-center dark:from-background dark:via-background dark:to-background sm:py-20">
          <div className="mx-auto max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">{aboutContent.eyebrow}</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              {aboutContent.title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {aboutContent.description}
            </p>
            <Button asChild size="lg" className="mt-8 min-h-11">
              <Link to="/find-technician">
                Find a Technician <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>

        <div className="mx-auto max-w-6xl space-y-14 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          {error && (
            <Alert variant="destructive" role="status" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <AlertTitle>Company details unavailable</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </div>
              <Button type="button" variant="outline" size="sm" onClick={fetchAbout} className="shrink-0">
                Try again
              </Button>
            </Alert>
          )}

          <section className="grid gap-8 md:grid-cols-2 md:items-stretch" aria-labelledby="about-process-title">
            <Card className="h-full">
              <CardHeader>
                <Wrench className="mb-2 h-8 w-8 text-primary" aria-hidden="true" />
                <CardTitle id="about-process-title" className="text-2xl">{aboutContent.missionLabel}</CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="space-y-3" aria-label="Loading company information">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                  </div>
                ) : (
                  <p className="leading-relaxed text-muted-foreground">
                    {about?.mission || aboutContent.mission}
                  </p>
                )}
              </CardContent>
            </Card>

            <Card className="h-full bg-muted/40">
              <CardHeader>
                <Search className="mb-2 h-8 w-8 text-primary" aria-hidden="true" />
                <CardTitle className="text-2xl">Explore the service directory</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed text-muted-foreground">
                  Browse repair categories, search technician profiles, and use the request forms to share what you need.
                </p>
                <Button asChild variant="outline" className="mt-6 min-h-11">
                  <Link to="/find-technician">Browse technicians</Link>
                </Button>
              </CardContent>
            </Card>
          </section>

          {about?.vision && (
            <section className="mx-auto max-w-3xl text-center" aria-labelledby="about-vision-title">
              <h2 id="about-vision-title" className="text-3xl font-bold tracking-tight text-foreground">
                Our vision
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{about.vision}</p>
            </section>
          )}

          {loading && (
            <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading service features">
              {[0, 1, 2].map((item) => (
                <Skeleton key={item} className="h-28 rounded-xl" />
              ))}
            </section>
          )}

          {!loading && features.length > 0 && (
            <section aria-labelledby="about-features-title">
              <div className="mx-auto mb-8 max-w-2xl text-center">
                <h2 id="about-features-title" className="text-3xl font-bold tracking-tight text-foreground">
                  More about our service
                </h2>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {features.map((feature, index) => (
                  <Card key={feature.id ?? `${feature.text}-${index}`}>
                    <CardHeader>
                      <CardTitle className="text-lg">{feature.text}</CardTitle>
                    </CardHeader>
                    {feature.description && (
                      <CardContent className="pt-0 text-muted-foreground">
                        {feature.description}
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </WebLayout>
  );
};

export default About;
