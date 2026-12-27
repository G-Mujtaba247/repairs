import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, Wrench } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Login() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    async function onSubmit(event) {
        event.preventDefault();
        setError('');

        if (!email.trim() || !password) {
            setError('Enter both your email address and password.');
            return;
        }

        setIsLoading(true);
        try {
            // Note: Admin auth API endpoint is not yet connected; preserve non-breaking preview navigation.
            await new Promise((resolve) => setTimeout(resolve, 400));
            toast.info('Admin authentication endpoint is not yet connected. Opening CMS preview.');
            navigate('/');
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="grid min-h-screen bg-background lg:grid-cols-2">
            <div className="relative hidden flex-col justify-between bg-primary p-10 text-primary-foreground lg:flex">
                <div className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-foreground/15">
                        <Wrench className="h-5 w-5" aria-hidden="true" />
                    </span>
                    RepairHub CMS
                </div>
                <div className="max-w-md space-y-3">
                    <h2 className="text-3xl font-bold leading-tight tracking-tight">
                        Manage repair bookings and website content in one place.
                    </h2>
                    <p className="text-sm leading-relaxed text-primary-foreground/85">
                        Review incoming service requests, update dynamic pages, and keep contact and company details accurate.
                    </p>
                </div>
                <p className="text-xs text-primary-foreground/70">© {new Date().getFullYear()} RepairHub</p>
            </div>

            <main className="flex items-center justify-center px-4 py-12 sm:px-8">
                <Card className="w-full max-w-md shadow-sm">
                    <CardHeader className="space-y-2 text-center">
                        <div className="mx-auto mb-1 flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground lg:hidden">
                            <Wrench className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <CardTitle className="text-2xl font-bold tracking-tight">Sign in to RepairHub CMS</CardTitle>
                        <CardDescription>Enter your administrator credentials to continue.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={onSubmit} className="space-y-4" noValidate>
                            {error && (
                                <p className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive" role="alert">
                                    {error}
                                </p>
                            )}
                            <div className="space-y-2">
                                <Label htmlFor="admin-email">Email address</Label>
                                <div className="relative">
                                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                                    <Input
                                        id="admin-email"
                                        placeholder="admin@repairhub.local"
                                        type="email"
                                        autoComplete="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        disabled={isLoading}
                                        required
                                        className="pl-9"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="admin-password">Password</Label>
                                <div className="relative">
                                    <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                                    <Input
                                        id="admin-password"
                                        placeholder="Enter your password"
                                        type={showPassword ? 'text' : 'password'}
                                        autoComplete="current-password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        disabled={isLoading}
                                        required
                                        className="pl-9 pr-10"
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    >
                                        {showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                                    </Button>
                                </div>
                            </div>
                            <Button type="submit" className="w-full" loading={isLoading}>
                                {isLoading ? 'Signing in…' : 'Sign in'}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
