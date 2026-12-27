import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    AlertCircle,
    ArrowRight,
    FileText,
    Globe,
    Home,
    Info,
    Pencil,
    Phone,
    Plus,
    Trash2,
} from 'lucide-react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Skeleton from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import ConfirmDialog from '@/components/ConfirmDialog';
import { CREATE_WEBPAGE, DELETE_WEBPAGE, LIST_WEBPAGES, UPDATE_WEBPAGE } from '@/resources/server_apis';

const corePages = [
    {
        name: 'Home page',
        description: 'Manage hero sliders, featured services, and customer reviews.',
        path: '/home',
        icon: Home,
        tone: 'bg-info/15 text-info',
    },
    {
        name: 'About page',
        description: 'Update company mission, vision, and key service highlights.',
        path: '/about',
        icon: Info,
        tone: 'bg-success/15 text-success',
    },
    {
        name: 'Contact page',
        description: 'Manage contact information, map location, and FAQs.',
        path: '/contact',
        icon: Phone,
        tone: 'bg-primary/12 text-primary',
    },
];

export default function Webpages() {
    const [dynamicPages, setDynamicPages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [status, setStatus] = useState(false);
    const [editorContent, setEditorContent] = useState('');
    const [saving, setSaving] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const getWebpages = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const response = await axios.get(LIST_WEBPAGES);
            if (response.data?.status === true) {
                setDynamicPages(Array.isArray(response.data.webpages) ? response.data.webpages : []);
            } else {
                setDynamicPages([]);
            }
        } catch {
            setError('Unable to load dynamic webpages. Please try again.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        getWebpages();
    }, [getWebpages]);

    const closeModal = () => {
        reset({ title: '', slug: '' });
        setEditingId(null);
        setEditorContent('');
        setStatus(false);
        setIsDialogOpen(false);
    };

    const handleSaveWebpage = async (data) => {
        setSaving(true);
        const myPage = {
            title: data.title.trim(),
            slug: data.slug.trim().replace(/^\/+/, ''),
            status,
            content: editorContent,
        };

        try {
            if (editingId) {
                const response = await axios.patch(`${UPDATE_WEBPAGE}/${editingId}`, myPage);
                if (response.data?.status === true) {
                    await getWebpages();
                    toast.success(response.data.message || 'Webpage updated.');
                    closeModal();
                } else {
                    toast.error(response.data?.message || 'Unable to update webpage.');
                }
            } else {
                const response = await axios.post(CREATE_WEBPAGE, myPage);
                if (response.data?.status === true) {
                    await getWebpages();
                    toast.success(response.data.message || 'Webpage created.');
                    closeModal();
                } else {
                    toast.error(response.data?.message || 'Unable to create webpage.');
                }
            }
        } catch {
            toast.error('Unable to save this page. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const confirmDelete = async () => {
        if (!deleteId) return;
        setDeleting(true);
        try {
            const response = await axios.delete(`${DELETE_WEBPAGE}/${deleteId}`);
            if (response.data?.status === true) {
                await getWebpages();
                toast.success(response.data.message || 'Webpage deleted.');
            } else {
                toast.error(response.data?.message || 'Unable to delete this page.');
            }
        } catch {
            toast.error('Unable to delete this page. Please try again.');
        } finally {
            setDeleting(false);
            setDeleteId(null);
        }
    };

    const openEdit = (page) => {
        setEditingId(page._id);
        reset({ title: page.title || '', slug: page.slug || '' });
        setEditorContent(page.content || '');
        setStatus(Boolean(page.status));
        setIsDialogOpen(true);
    };

    const openAdd = () => {
        setEditingId(null);
        reset({ title: '', slug: '' });
        setEditorContent('');
        setStatus(false);
        setIsDialogOpen(true);
    };

    return (
        <div className="space-y-8">
            <section className="space-y-5">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Webpages</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Manage the content and structure of your website pages.
                    </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {corePages.map((page) => (
                        <Card key={page.path} className="flex h-full flex-col transition-shadow duration-200 hover:shadow-md">
                            <CardHeader>
                                <div className="flex items-center gap-3">
                                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${page.tone}`}>
                                        <page.icon className="h-5 w-5" aria-hidden="true" />
                                    </div>
                                    <CardTitle className="text-lg">{page.name}</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="flex flex-1 flex-col justify-between gap-5">
                                <CardDescription className="text-sm leading-relaxed">
                                    {page.description}
                                </CardDescription>
                                <Button asChild className="group w-full">
                                    <Link to={page.path}>
                                        Edit page
                                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                                    </Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            <section className="space-y-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">Dynamic webpages</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Create and manage custom pages published on your site.
                        </p>
                    </div>
                    <Button type="button" onClick={openAdd} className="w-full sm:w-auto">
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        Create page
                    </Button>
                </div>

                <Card>
                    <CardContent className="p-0">
                        {error && (
                            <div className="m-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive sm:flex-row sm:items-center" role="alert">
                                <div className="flex items-start gap-2.5">
                                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                                    <span>{error}</span>
                                </div>
                                <Button type="button" variant="outline" size="sm" onClick={getWebpages}>
                                    Try again
                                </Button>
                            </div>
                        )}

                        {loading && (
                            <div className="space-y-3 p-6" aria-label="Loading dynamic pages">
                                <Skeleton className="h-10 w-full" />
                                <Skeleton className="h-10 w-full" />
                                <Skeleton className="h-10 w-full" />
                            </div>
                        )}

                        {!loading && !error && dynamicPages.length > 0 && (
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader className="bg-muted/40">
                                        <TableRow>
                                            <TableHead>Page title</TableHead>
                                            <TableHead>URL slug</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {dynamicPages.map((page) => (
                                            <TableRow key={page._id ?? page.slug}>
                                                <TableCell className="font-medium text-foreground">
                                                    <div className="flex items-center gap-2">
                                                        <FileText className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                                                        <span className="truncate">{page.title}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                                                        <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                                        /{page.slug}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant={page.status ? 'success' : 'warning'}>
                                                        {page.status ? 'Published' : 'Draft'}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex justify-end gap-1">
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="icon"
                                                            aria-label={`Edit ${page.title}`}
                                                            onClick={() => openEdit(page)}
                                                        >
                                                            <Pencil className="h-4 w-4" aria-hidden="true" />
                                                        </Button>
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="icon"
                                                            className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                                                            aria-label={`Delete ${page.title}`}
                                                            onClick={() => setDeleteId(page._id)}
                                                        >
                                                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        )}

                        {!loading && !error && dynamicPages.length === 0 && (
                            <div className="p-6">
                                <EmptyState
                                    title="No dynamic pages yet"
                                    description="Create a custom page such as Privacy Policy, Warranty Terms, or Service Areas."
                                    action={
                                        <Button type="button" onClick={openAdd}>
                                            <Plus className="h-4 w-4" aria-hidden="true" />
                                            Create page
                                        </Button>
                                    }
                                />
                            </div>
                        )}
                    </CardContent>
                </Card>
            </section>

            <Dialog open={isDialogOpen} onOpenChange={(open) => (open ? setIsDialogOpen(true) : closeModal())}>
                <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>{editingId ? 'Edit webpage' : 'Create webpage'}</DialogTitle>
                        <DialogDescription>
                            Provide the title, URL slug, and body content for this page.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSubmit(handleSaveWebpage)} className="space-y-5">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="page-title">Page title</Label>
                                <Input
                                    id="page-title"
                                    {...register('title', { required: 'Enter a page title.' })}
                                    placeholder="e.g. Warranty terms"
                                    aria-invalid={Boolean(errors.title)}
                                />
                                {errors.title && (
                                    <p className="text-xs text-destructive" role="alert">{errors.title.message}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="page-slug">URL slug</Label>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-muted-foreground">/</span>
                                    <Input
                                        id="page-slug"
                                        {...register('slug', { required: 'Enter a URL slug.' })}
                                        placeholder="warranty-terms"
                                        aria-invalid={Boolean(errors.slug)}
                                    />
                                </div>
                                {errors.slug && (
                                    <p className="text-xs text-destructive" role="alert">{errors.slug.message}</p>
                                )}
                            </div>
                        </div>

                        <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/30 p-3">
                            <Checkbox
                                checked={status}
                                onCheckedChange={(value) => setStatus(Boolean(value))}
                                id="page-publish"
                            />
                            <Label htmlFor="page-publish" className="cursor-pointer">
                                Publish this page immediately
                            </Label>
                        </div>

                        <div className="space-y-2">
                            <Label>Page content</Label>
                            <div className="pb-12 sm:pb-10">
                                <ReactQuill
                                    theme="snow"
                                    value={editorContent}
                                    onChange={setEditorContent}
                                    className="h-64"
                                />
                            </div>
                        </div>

                        <DialogFooter className="pt-2">
                            <Button type="button" variant="outline" onClick={closeModal} disabled={saving}>
                                Cancel
                            </Button>
                            <Button type="submit" loading={saving}>
                                {saving ? 'Saving…' : 'Save page'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <ConfirmDialog
                open={Boolean(deleteId)}
                onOpenChange={(open) => !open && setDeleteId(null)}
                loading={deleting}
                title="Delete this webpage?"
                description="This page will be permanently removed from your site."
                confirmLabel="Delete"
                onConfirm={confirmDelete}
            />
        </div>
    );
}
