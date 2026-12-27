import React, { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { AlertCircle, Plus, Trash2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Skeleton from '@/components/ui/Skeleton';
import { ABOUTUS_DETAIL, CREATE_ABOUTUS, UPDATE_ABOUTUS } from '@/resources/server_apis';

export default function About() {
    const { register, handleSubmit, reset } = useForm();
    const [preview, setPreview] = useState('');
    const [features, setFeatures] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    const getAbout = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const response = await axios.get(ABOUTUS_DETAIL);
            if (response.data?.status === true) {
                const entry = response.data.aboutUs?.[0];
                if (entry) {
                    reset(entry);
                    setFeatures(Array.isArray(entry.features) ? entry.features : []);
                }
            } else {
                setError(response.data?.message || 'Unable to load About page content.');
            }
        } catch {
            setError('Unable to load About page content. Please try again.');
        } finally {
            setLoading(false);
        }
    }, [reset]);

    useEffect(() => {
        getAbout();
    }, [getAbout]);

    const handlePreviewFile = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => setPreview(ev.target.result);
        reader.readAsDataURL(file);
    };

    const addFeature = () => {
        setFeatures((prev) => [...prev, { id: Date.now(), text: '' }]);
    };

    const removeFeature = (id) => {
        setFeatures((prev) => prev.filter((f) => f.id !== id));
    };

    const updateFeature = (id, text) => {
        setFeatures((prev) => prev.map((f) => (f.id === id ? { ...f, text } : f)));
    };

    const handleSaveAbout = async (data) => {
        setSaving(true);
        try {
            const aboutData = {
                mission: data.mission,
                vision: data.vision,
                file: preview,
                features,
            };
            const response = data._id
                ? await axios.patch(`${UPDATE_ABOUTUS}/${data._id}`, aboutData)
                : await axios.post(CREATE_ABOUTUS, aboutData);

            if (response.data?.status === true) {
                toast.success(response.data.message || 'About page saved.');
            } else {
                toast.error(response.data?.message || 'Unable to save About page content.');
            }
        } catch {
            toast.error('Unable to save About page content. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="max-w-4xl space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">About page</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Manage your company mission, vision, and key highlights.
                </p>
            </div>

            {error && (
                <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive sm:flex-row sm:items-center" role="alert">
                    <div className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{error}</span>
                    </div>
                    <Button type="button" variant="outline" size="sm" onClick={getAbout}>
                        Try again
                    </Button>
                </div>
            )}

            {loading ? (
                <Card>
                    <CardContent className="space-y-4 p-6" aria-label="Loading About page content">
                        <Skeleton className="h-6 w-48" />
                        <Skeleton className="h-24 w-full" />
                        <Skeleton className="h-24 w-full" />
                    </CardContent>
                </Card>
            ) : (
                <form onSubmit={handleSubmit(handleSaveAbout)} className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Company overview</CardTitle>
                            <CardDescription>Define your company's mission and vision.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-5">
                            <div className="space-y-2">
                                <Label htmlFor="mission">Our mission</Label>
                                <Textarea
                                    id="mission"
                                    className="min-h-28"
                                    placeholder="Describe what RepairHub does for customers and technicians…"
                                    {...register('mission')}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="vision">Our vision</Label>
                                <Textarea
                                    id="vision"
                                    className="min-h-28"
                                    placeholder="Share the long-term goal for your service…"
                                    {...register('vision')}
                                />
                            </div>
                            <div className="space-y-2">
                                <div className="grid w-full max-w-sm gap-2">
                                    <Label htmlFor="picture">Featured image</Label>
                                    <Input id="picture" accept="image/*" onChange={handlePreviewFile} type="file" />
                                </div>
                                {preview && (
                                    <img
                                        src={preview}
                                        className="mt-2 h-28 w-28 rounded-lg border border-border object-cover"
                                        alt="Selected About page preview"
                                    />
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Why choose us</CardTitle>
                            <CardDescription>List the key benefits shown on the About page.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {features.length === 0 && (
                                <p className="text-sm text-muted-foreground">No features added yet.</p>
                            )}
                            {features.map((feature, index) => (
                                <div key={feature.id} className="flex items-center gap-2">
                                    <Input
                                        value={feature.text}
                                        onChange={(e) => updateFeature(feature.id, e.target.value)}
                                        placeholder={`Feature ${index + 1}`}
                                        aria-label={`Feature ${index + 1}`}
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="shrink-0 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                                        aria-label={`Remove feature ${index + 1}`}
                                        onClick={() => removeFeature(feature.id)}
                                    >
                                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                                    </Button>
                                </div>
                            ))}
                            <Button type="button" variant="outline" onClick={addFeature} className="w-full">
                                <Plus className="h-4 w-4" aria-hidden="true" />
                                Add feature
                            </Button>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end">
                        <Button type="submit" size="lg" loading={saving}>
                            {saving ? 'Saving…' : 'Save changes'}
                        </Button>
                    </div>
                </form>
            )}
        </div>
    );
}
