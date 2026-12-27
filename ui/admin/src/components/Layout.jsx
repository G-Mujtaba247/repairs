import React, { useEffect, useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import {
    LayoutDashboard,
    LayoutTemplate,
    Home,
    Info,
    Phone,
    Settings,
    Menu,
    CalendarCheck,
    Wrench,
    ChevronRight,
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Webpages', path: '/webpages', icon: LayoutTemplate },
    { name: 'Home page', path: '/home', icon: Home, parent: { name: 'Webpages', path: '/webpages' } },
    { name: 'About page', path: '/about', icon: Info, parent: { name: 'Webpages', path: '/webpages' } },
    { name: 'Contact page', path: '/contact', icon: Phone, parent: { name: 'Webpages', path: '/webpages' } },
    { name: 'Bookings', path: '/booking', icon: CalendarCheck },
    { name: 'Settings', path: '/settings', icon: Settings },
];

const Sidebar = ({ className = '', onClose }) => {
    const location = useLocation();

    return (
        <div className={`flex h-full flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground ${className}`}>
            <div className="flex h-16 items-center gap-2.5 border-b border-sidebar-border px-6">
                <Link to="/" onClick={onClose} className="flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                        <Wrench className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-lg font-bold tracking-tight text-foreground">RepairHub CMS</span>
                </Link>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Admin navigation">
                {navItems.map((item) => {
                    const isActive = item.path === '/'
                        ? location.pathname === '/'
                        : location.pathname.startsWith(item.path);
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            onClick={onClose}
                            aria-current={isActive ? 'page' : undefined}
                            className={`group flex min-h-10 items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-200
                                ${isActive
                                    ? 'bg-primary text-primary-foreground shadow-sm'
                                    : 'text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                                }`}
                        >
                            <item.icon
                                className={`h-4 w-4 shrink-0 ${isActive ? 'text-primary-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}
                                aria-hidden="true"
                            />
                            <span className="truncate">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>
            <div className="border-t border-sidebar-border p-3">
                <div className="flex items-center gap-3 rounded-lg bg-muted/60 p-2.5">
                    <Avatar aria-label="Admin account" className="h-9 w-9">
                        <AvatarImage alt="" />
                        <AvatarFallback className="bg-primary/12 text-xs font-semibold text-primary">RH</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-foreground">Operations Admin</p>
                        <p className="truncate text-xs text-muted-foreground">admin@repairhub.local</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function Layout() {
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const location = useLocation();

    const activeRoute = navItems.find((item) =>
        item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path)
    );

    useEffect(() => {
        document.title = activeRoute ? `RepairHub CMS | ${activeRoute.name}` : 'RepairHub CMS';
    }, [activeRoute]);

    return (
        <div className="flex min-h-screen bg-background text-foreground">
            <a
                href="#admin-main-content"
                className="sr-only rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:not-sr-only"
            >
                Skip to main content
            </a>

            {/* Desktop Sidebar */}
            <aside className="fixed inset-y-0 z-40 hidden w-64 md:block">
                <Sidebar />
            </aside>

            {/* Mobile Sidebar */}
            <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
                <SheetContent side="left" className="w-64 p-0">
                    <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                    <Sidebar onClose={() => setIsMobileOpen(false)} />
                </SheetContent>
            </Sheet>

            {/* Main Content */}
            <div className="flex min-h-screen min-w-0 flex-1 flex-col md:ml-64">
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/75 sm:px-6">
                    <div className="flex min-w-0 items-center gap-3">
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="shrink-0 md:hidden"
                            onClick={() => setIsMobileOpen(true)}
                            aria-label="Open admin navigation"
                        >
                            <Menu className="h-5 w-5" aria-hidden="true" />
                        </Button>

                        {activeRoute?.parent ? (
                            <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground">
                                <Link to={activeRoute.parent.path} className="truncate hover:text-foreground">
                                    {activeRoute.parent.name}
                                </Link>
                                <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span className="truncate font-medium text-foreground">{activeRoute.name}</span>
                            </nav>
                        ) : (
                            <span className="truncate text-sm font-medium text-muted-foreground md:hidden">
                                {activeRoute?.name || 'RepairHub CMS'}
                            </span>
                        )}
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                        <ThemeToggle />
                    </div>
                </header>

                <main id="admin-main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 md:px-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
