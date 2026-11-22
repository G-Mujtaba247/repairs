import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import axios from 'axios';
import { Wrench } from 'lucide-react';
import { brand } from '../data/siteContent';
import { LIST_WEBPAGES } from '../resources/server_apis';

const linkGroups = [
  {
    title: 'Services',
    links: [
      { to: '/find-technician', label: 'Find a technician' },
      { to: '/technician-register', label: 'Become a technician' },
      { to: '/contact', label: 'Request a repair' },
    ],
  },
  {
    title: 'Company',
    links: [
      { to: '/about', label: 'About' },
      { to: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Account',
    links: [{ to: '/auth', label: 'Sign in' }],
  },
];

const Footer = () => {
  const [webpages, setWebpages] = useState([]);

  useEffect(() => {
    const fetchWebpages = async () => {
      try {
        const response = await axios.get(LIST_WEBPAGES);
        if (response.data.status === true && Array.isArray(response.data.webpages)) {
          setWebpages(response.data.webpages);
        } else {
          setWebpages([]);
        }
      } catch (error) {
        console.error('Error fetching webpages:', error);
        setWebpages([]);
      }
    };

    fetchWebpages();
  }, []);

  return (
    <footer className="w-full border-t border-border bg-background py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2" aria-label={`${brand.name} home`}>
              <span className="rounded-md bg-primary p-1.5 text-primary-foreground">
                <Wrench className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xl font-bold tracking-tight text-foreground">{brand.name}</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {brand.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-3 lg:justify-items-end">
            {linkGroups.map((group) => (
              <div key={group.title} className="flex flex-col gap-4">
                <h2 className="font-semibold text-foreground">{group.title}</h2>
                <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
                  {group.links.map((link) => (
                    <li key={`${link.to}-${link.label}`}>
                      <Link to={link.to} className="transition-colors hover:text-foreground">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {brand.name}</p>
          {webpages.length > 0 && (
            <nav aria-label="Additional pages" className="flex flex-wrap gap-x-6 gap-y-3">
              {webpages.map((page) => (
                <Link
                  key={page.id}
                  to={`/${page.slug}`}
                  className="underline underline-offset-4 transition-colors hover:text-foreground"
                >
                  {page.title}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
