import React, { useState } from 'react';
import { toast } from 'sonner';
import { Plus, Trash2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function Settings() {
    const [profile, setProfile] = useState({
        name: 'Operations Admin',
        email: 'admin@repairhub.local',
    });

    const handleProfileSubmit = (e) => {
        e.preventDefault();
        toast.info('Profile preferences updated locally. Backend persistence is not yet connected.');
    };

    return (
        <div className="max-w-4xl space-y-6">
            <div>
                <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Settings</h1>
                    <Badge variant="outline">Local preview</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                    Manage your administrator profile and global website settings.
                </p>
            </div>
            <Separator />

            <div className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Profile</CardTitle>
                        <CardDescription>Update your display name and contact email.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleProfileSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="admin-name">Name</Label>
                                <Input
                                    id="admin-name"
                                    value={profile.name}
                                    onChange={(e) => setProfile((prev) => ({ ...prev, name: e.target.value }))}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="admin-email">Email</Label>
                                <Input
                                    id="admin-email"
                                    type="email"
                                    value={profile.email}
                                    onChange={(e) => setProfile((prev) => ({ ...prev, email: e.target.value }))}
                                />
                            </div>
                            <div className="flex justify-end">
                                <Button type="submit">Save changes</Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                <WebsiteSettings />
            </div>
        </div>
    );
}

function WebsiteSettings() {
    const [appName, setAppName] = useState('RepairHub');
    const [copyright, setCopyright] = useState(`© ${new Date().getFullYear()} RepairHub`);
    const [socials, setSocials] = useState([
        { id: 1, platform: 'Facebook', url: '' },
        { id: 2, platform: 'Instagram', url: '' },
    ]);

    const addSocial = () => {
        setSocials((prev) => [...prev, { id: Date.now(), platform: '', url: '' }]);
    };

    const removeSocial = (id) => {
        setSocials((prev) => prev.filter((s) => s.id !== id));
    };

    const updateSocial = (id, field, value) => {
        setSocials((prev) => prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        toast.info('Website settings updated locally. Backend persistence is not yet connected.');
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-lg">Website settings</CardTitle>
                <CardDescription>Manage global branding and footer links.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                        <Label htmlFor="appname">Application name</Label>
                        <Input
                            id="appname"
                            value={appName}
                            onChange={(e) => setAppName(e.target.value)}
                            placeholder="RepairHub"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="applogo">Application logo</Label>
                        <Input type="file" id="applogo" accept="image/*" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="copyright">Copyright text</Label>
                        <Input
                            id="copyright"
                            value={copyright}
                            onChange={(e) => setCopyright(e.target.value)}
                            placeholder="© 2026 RepairHub"
                        />
                    </div>

                    <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <Label>Social media links</Label>
                            <Button type="button" variant="outline" size="sm" onClick={addSocial}>
                                <Plus className="h-4 w-4" aria-hidden="true" />
                                Add link
                            </Button>
                        </div>
                        <div className="space-y-2.5">
                            {socials.map((social, index) => (
                                <div key={social.id} className="grid gap-2 sm:grid-cols-[180px_1fr_auto] sm:items-center">
                                    <Input
                                        placeholder="Platform (e.g. LinkedIn)"
                                        aria-label={`Social platform ${index + 1}`}
                                        value={social.platform}
                                        onChange={(e) => updateSocial(social.id, 'platform', e.target.value)}
                                    />
                                    <Input
                                        type="url"
                                        placeholder="https://"
                                        aria-label={`Social URL ${index + 1}`}
                                        value={social.url}
                                        onChange={(e) => updateSocial(social.id, 'url', e.target.value)}
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="justify-self-end text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                                        aria-label={`Remove social link ${index + 1}`}
                                        onClick={() => removeSocial(social.id)}
                                    >
                                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <Button type="submit">Save website settings</Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
