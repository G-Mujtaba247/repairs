import React, { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { AlertCircle, Plus, Trash2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import Skeleton from '@/components/ui/Skeleton';
import { CONTACTUS_DETAIL, CREATE_CONTACTUS, UPDATE_CONTACTUS } from '@/resources/server_apis';

export default function Contact() {
    const { register, handleSubmit, reset } = useForm();
    const [faqs, setFAQS] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    const fetchContactDetails = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const response = await axios.get(CONTACTUS_DETAIL);
            if (response.data?.status === true) {
                const entry = response.data.contactUs?.[0];
                if (entry) {
                    reset(entry);
                    setFAQS(Array.isArray(entry.faqs) ? entry.faqs : []);
                }
            } else {
                setError(response.data?.message || 'Unable to load contact page content.');
            }
        } catch {
            setError('Unable to load contact page content. Please try again.');
        } finally {
            setLoading(false);
        }
    }, [reset]);

    useEffect(() => {
        fetchContactDetails();
    }, [fetchContactDetails]);

    const handleSaveContactDetails = async (data) => {
        setSaving(true);
        try {
            const payload = {
                phone: data.phone,
                address: data.address,
                email: data.email,
                map: data.map,
                faqs,
            };

            const response = data._id
                ? await axios.patch(`${UPDATE_CONTACTUS}/${data._id}`, payload)
                : await axios.post(CREATE_CONTACTUS, payload);

            if (response.data?.status === true) {
                reset(data._id ? response.data.updatedContactUs : response.data.newContactUs);
                toast.success(response.data.message || 'Contact page saved.');
            } else {
                toast.error(response.data?.message || 'Unable to save contact details.');
            }
        } catch {
            toast.error('Unable to save contact page content. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const addFAQ = () => {
        setFAQS((prev) => [...prev, { id: Date.now(), question: '', answer: '' }]);
    };

    const removeFAQ = (id) => {
        setFAQS((prev) => prev.filter((f) => f.id !== id));
    };

    const updateFAQ = (id, field, value) => {
        setFAQS((prev) => prev.map((f) => (f.id === id ? { ...f, [field]: value } : f)));
    };

    return (
        <div className="max-w-4xl space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Contact page</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Manage your contact information, map location, and FAQs.
                </p>
            </div>

            {error && (
                <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive sm:flex-row sm:items-center" role="alert">
                    <div className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{error}</span>
                    </div>
                    <Button type="button" variant="outline" size="sm" onClick={fetchContactDetails}>
                        Try again
                    </Button>
                </div>
            )}

            {loading ? (
                <Card>
                    <CardContent className="space-y-4 p-6" aria-label="Loading contact page content">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-24 w-full" />
                        <Skeleton className="h-10 w-2/3" />
                    </CardContent>
                </Card>
            ) : (
                <form onSubmit={handleSubmit(handleSaveContactDetails)} className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Contact information</CardTitle>
                            <CardDescription>Update the details displayed on your public contact page.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone number</Label>
                                    <Input {...register('phone')} id="phone" type="tel" placeholder="+1 (555) 123-4567" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email address</Label>
                                    <Input {...register('email')} id="email" type="email" placeholder="support@repairhub.local" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="address">Physical address</Label>
                                <Textarea {...register('address')} id="address" placeholder="Street address, city, state, postal code" />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="map">Google Maps embed URL</Label>
                                <Input {...register('map')} id="map" type="url" placeholder="https://www.google.com/maps/embed?..." />
                                <p className="text-xs text-muted-foreground">
                                    Paste the src URL from a Google Maps embed snippet.
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Frequently asked questions</CardTitle>
                            <CardDescription>Add clear answers to common repair questions.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {faqs.length === 0 && (
                                <p className="text-sm text-muted-foreground">No FAQs added yet.</p>
                            )}
                            {faqs.map((faq, index) => (
                                <div key={faq.id} className="grid gap-2 rounded-lg border border-border/60 bg-muted/30 p-3 sm:grid-cols-[1fr_1fr_auto] sm:items-center">
                                    <Input
                                        value={faq.question}
                                        onChange={(e) => updateFAQ(faq.id, 'question', e.target.value)}
                                        placeholder="Question"
                                        aria-label={`FAQ question ${index + 1}`}
                                    />
                                    <Input
                                        value={faq.answer}
                                        onChange={(e) => updateFAQ(faq.id, 'answer', e.target.value)}
                                        placeholder="Answer"
                                        aria-label={`FAQ answer ${index + 1}`}
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="justify-self-end text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                                        aria-label={`Remove FAQ ${index + 1}`}
                                        onClick={() => removeFAQ(faq.id)}
                                    >
                                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                                    </Button>
                                </div>
                            ))}
                            <Button type="button" onClick={addFAQ} variant="outline" className="w-full">
                                <Plus className="h-4 w-4" aria-hidden="true" />
                                Add FAQ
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
