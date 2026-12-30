import React, { useState } from 'react';
import { toast } from 'sonner';
import { Image as ImageIcon, Pencil, Plus, Snowflake, Star, Trash2, Waves } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ConfirmDialog from '@/components/ConfirmDialog';

const serviceIconMap = {
    snowflake: Snowflake,
    washer: Waves,
};

export default function Home() {
    const [slides, setSlides] = useState([
        { id: 1, title: 'Professional repair services', buttonText: 'Book now', image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a783?q=80&w=2070&auto=format&fit=crop' },
        { id: 2, title: 'Verified local technicians', buttonText: 'Browse team', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop' },
    ]);
    const [services, setServices] = useState([
        { id: 1, title: 'Refrigerator repair', description: 'Diagnostics and repair for cooling, seal, and compressor issues.', icon: 'snowflake' },
        { id: 2, title: 'Washing machine repair', description: 'Fixing leaks, drainage faults, and spin-cycle problems.', icon: 'washer' },
    ]);
    const [reviews, setReviews] = useState([
        { id: 1, name: 'Olivia Martin', rating: 5, comment: 'The refrigerator was repaired during the first visit.' },
        { id: 2, name: 'Noah Williams', rating: 4, comment: 'Clear updates and a careful laptop battery replacement.' },
    ]);

    const [activeTab, setActiveTab] = useState('sliders');
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [currentItem, setCurrentItem] = useState(null);
    const [dialogType, setDialogType] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);

    const handleSave = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const id = currentItem ? currentItem.id : Date.now();

        if (dialogType === 'slide') {
            const newItem = {
                id,
                title: String(formData.get('title') || '').trim(),
                buttonText: String(formData.get('buttonText') || '').trim(),
                image: String(formData.get('image') || '').trim(),
            };
            setSlides(currentItem ? slides.map((i) => (i.id === id ? newItem : i)) : [...slides, newItem]);
            toast.success(currentItem ? 'Slide updated.' : 'Slide added.');
        } else if (dialogType === 'service') {
            const newItem = {
                id,
                title: String(formData.get('title') || '').trim(),
                description: String(formData.get('description') || '').trim(),
                icon: String(formData.get('icon') || '').trim(),
            };
            setServices(currentItem ? services.map((i) => (i.id === id ? newItem : i)) : [...services, newItem]);
            toast.success(currentItem ? 'Service updated.' : 'Service added.');
        } else if (dialogType === 'review') {
            const newItem = {
                id,
                name: String(formData.get('name') || '').trim(),
                rating: Math.min(5, Math.max(1, parseInt(formData.get('rating'), 10) || 5)),
                comment: String(formData.get('comment') || '').trim(),
            };
            setReviews(currentItem ? reviews.map((i) => (i.id === id ? newItem : i)) : [...reviews, newItem]);
            toast.success(currentItem ? 'Review updated.' : 'Review added.');
        }

        setIsDialogOpen(false);
        setCurrentItem(null);
        setDialogType(null);
    };

    const confirmDelete = () => {
        if (!deleteTarget) return;
        const { id, type } = deleteTarget;
        if (type === 'slide') setSlides((prev) => prev.filter((i) => i.id !== id));
        if (type === 'service') setServices((prev) => prev.filter((i) => i.id !== id));
        if (type === 'review') setReviews((prev) => prev.filter((i) => i.id !== id));
        toast.success('Item removed.');
        setDeleteTarget(null);
    };

    const openEdit = (item, type) => {
        setCurrentItem(item);
        setDialogType(type);
        setIsDialogOpen(true);
    };

    const openAdd = (type) => {
        setCurrentItem(null);
        setDialogType(type);
        setIsDialogOpen(true);
    };

    const dialogLabel = dialogType === 'slide' ? 'slide' : dialogType === 'service' ? 'service' : 'review';

    return (
        <div className="space-y-6">
            <div>
                <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Home page</h1>
                    <Badge variant="outline">Local preview</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                    Manage hero sliders, featured services, and customer reviews.
                </p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
                <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 sm:w-auto">
                    <TabsTrigger value="sliders">Hero sliders</TabsTrigger>
                    <TabsTrigger value="services">Services</TabsTrigger>
                    <TabsTrigger value="reviews">Customer reviews</TabsTrigger>
                </TabsList>

                <TabsContent value="sliders" className="space-y-4">
                    <div className="flex justify-end">
                        <Button type="button" onClick={() => openAdd('slide')} className="w-full sm:w-auto">
                            <Plus className="h-4 w-4" aria-hidden="true" />
                            Add slide
                        </Button>
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Hero sliders</CardTitle>
                            <CardDescription>Manage the main banners displayed on the home page.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                            {slides.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <Table>
                                        <TableHeader className="bg-muted/40">
                                            <TableRow>
                                                <TableHead className="w-24">Image</TableHead>
                                                <TableHead>Title</TableHead>
                                                <TableHead>Button text</TableHead>
                                                <TableHead className="text-right">Actions</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {slides.map((slide) => (
                                                <TableRow key={slide.id}>
                                                    <TableCell>
                                                        <div className="relative h-11 w-16 overflow-hidden rounded-md border border-border bg-muted">
                                                            {slide.image ? (
                                                                <img src={slide.image} alt={slide.title} className="h-full w-full object-cover" loading="lazy" />
                                                            ) : (
                                                                <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                                                                    <ImageIcon className="h-4 w-4" aria-hidden="true" />
                                                                </div>
                                                            )}
                                                        </div>
                                                    </TableCell>
                                                    <TableCell className="font-medium text-foreground">{slide.title}</TableCell>
                                                    <TableCell>{slide.buttonText}</TableCell>
                                                    <TableCell className="text-right">
                                                        <div className="flex justify-end gap-1">
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="icon"
                                                                aria-label={`Edit slide ${slide.title}`}
                                                                onClick={() => openEdit(slide, 'slide')}
                                                            >
                                                                <Pencil className="h-4 w-4" aria-hidden="true" />
                                                            </Button>
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="icon"
                                                                className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                                                                aria-label={`Delete slide ${slide.title}`}
                                                                onClick={() => setDeleteTarget({ id: slide.id, type: 'slide' })}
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
                            ) : (
                                <div className="p-6">
                                    <EmptyState
                                        title="No slides yet"
                                        description="Add a hero slide to feature at the top of the home page."
                                        action={<Button type="button" onClick={() => openAdd('slide')}>Add slide</Button>}
                                    />
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="services" className="space-y-4">
                    <div className="flex justify-end">
                        <Button type="button" onClick={() => openAdd('service')} className="w-full sm:w-auto">
                            <Plus className="h-4 w-4" aria-hidden="true" />
                            Add service
                        </Button>
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Services</CardTitle>
                            <CardDescription>Manage the featured services section.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                            {services.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <Table>
                                        <TableHeader className="bg-muted/40">
                                            <TableRow>
                                                <TableHead className="w-16">Icon</TableHead>
                                                <TableHead>Title</TableHead>
                                                <TableHead>Description</TableHead>
                                                <TableHead className="text-right">Actions</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {services.map((service) => {
                                                const Icon = serviceIconMap[service.icon];
                                                return (
                                                    <TableRow key={service.id}>
                                                        <TableCell>
                                                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                                {Icon ? (
                                                                    <Icon className="h-4 w-4" aria-hidden="true" />
                                                                ) : (
                                                                    <span className="text-sm font-semibold">{service.icon || '•'}</span>
                                                                )}
                                                            </div>
                                                        </TableCell>
                                                        <TableCell className="whitespace-nowrap font-medium text-foreground">{service.title}</TableCell>
                                                        <TableCell className="max-w-md text-muted-foreground">{service.description}</TableCell>
                                                        <TableCell className="text-right">
                                                            <div className="flex justify-end gap-1">
                                                                <Button
                                                                    type="button"
                                                                    variant="ghost"
                                                                    size="icon"
                                                                    aria-label={`Edit service ${service.title}`}
                                                                    onClick={() => openEdit(service, 'service')}
                                                                >
                                                                    <Pencil className="h-4 w-4" aria-hidden="true" />
                                                                </Button>
                                                                <Button
                                                                    type="button"
                                                                    variant="ghost"
                                                                    size="icon"
                                                                    className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                                                                    aria-label={`Delete service ${service.title}`}
                                                                    onClick={() => setDeleteTarget({ id: service.id, type: 'service' })}
                                                                >
                                                                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                                                                </Button>
                                                            </div>
                                                        </TableCell>
                                                    </TableRow>
                                                );
                                            })}
                                        </TableBody>
                                    </Table>
                                </div>
                            ) : (
                                <div className="p-6">
                                    <EmptyState
                                        title="No services yet"
                                        description="Add repair services to highlight on the home page."
                                        action={<Button type="button" onClick={() => openAdd('service')}>Add service</Button>}
                                    />
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="reviews" className="space-y-4">
                    <div className="flex justify-end">
                        <Button type="button" onClick={() => openAdd('review')} className="w-full sm:w-auto">
                            <Plus className="h-4 w-4" aria-hidden="true" />
                            Add review
                        </Button>
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Customer reviews</CardTitle>
                            <CardDescription>Manage customer testimonials shown on the home page.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                            {reviews.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <Table>
                                        <TableHeader className="bg-muted/40">
                                            <TableRow>
                                                <TableHead>Name</TableHead>
                                                <TableHead>Rating</TableHead>
                                                <TableHead>Comment</TableHead>
                                                <TableHead className="text-right">Actions</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {reviews.map((review) => (
                                                <TableRow key={review.id}>
                                                    <TableCell className="whitespace-nowrap font-medium text-foreground">{review.name}</TableCell>
                                                    <TableCell>
                                                        <span className="inline-flex items-center gap-1 font-medium text-foreground">
                                                            {review.rating}
                                                            <Star className="h-3.5 w-3.5 fill-warning text-warning" aria-hidden="true" />
                                                        </span>
                                                    </TableCell>
                                                    <TableCell className="max-w-xs truncate text-muted-foreground" title={review.comment}>
                                                        {review.comment}
                                                    </TableCell>
                                                    <TableCell className="text-right">
                                                        <div className="flex justify-end gap-1">
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="icon"
                                                                aria-label={`Edit review by ${review.name}`}
                                                                onClick={() => openEdit(review, 'review')}
                                                            >
                                                                <Pencil className="h-4 w-4" aria-hidden="true" />
                                                            </Button>
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="icon"
                                                                className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                                                                aria-label={`Delete review by ${review.name}`}
                                                                onClick={() => setDeleteTarget({ id: review.id, type: 'review' })}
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
                            ) : (
                                <div className="p-6">
                                    <EmptyState
                                        title="No reviews yet"
                                        description="Add approved customer testimonials to build trust."
                                        action={<Button type="button" onClick={() => openAdd('review')}>Add review</Button>}
                                    />
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>{currentItem ? `Edit ${dialogLabel}` : `Add ${dialogLabel}`}</DialogTitle>
                        <DialogDescription>
                            Update the details below and save your changes.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSave} className="space-y-4">
                        {dialogType === 'slide' && (
                            <>
                                <div className="space-y-2">
                                    <Label htmlFor="slide-title">Slide title</Label>
                                    <Input id="slide-title" name="title" defaultValue={currentItem?.title} placeholder="e.g. Professional repair services" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="slide-button">Button text</Label>
                                    <Input id="slide-button" name="buttonText" defaultValue={currentItem?.buttonText} placeholder="e.g. Book now" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="slide-image">Image URL</Label>
                                    <Input id="slide-image" name="image" type="url" defaultValue={currentItem?.image} placeholder="https://..." required />
                                </div>
                            </>
                        )}
                        {dialogType === 'service' && (
                            <>
                                <div className="space-y-2">
                                    <Label htmlFor="service-title">Service title</Label>
                                    <Input id="service-title" name="title" defaultValue={currentItem?.title} placeholder="e.g. Refrigerator repair" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="service-icon">Icon key</Label>
                                    <Input id="service-icon" name="icon" defaultValue={currentItem?.icon} placeholder="e.g. snowflake or washer" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="service-description">Description</Label>
                                    <Textarea id="service-description" name="description" defaultValue={currentItem?.description} placeholder="Brief description of the service…" required />
                                </div>
                            </>
                        )}
                        {dialogType === 'review' && (
                            <>
                                <div className="space-y-2">
                                    <Label htmlFor="review-name">Customer name</Label>
                                    <Input id="review-name" name="name" defaultValue={currentItem?.name} placeholder="Enter customer name" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="review-rating">Rating (1–5)</Label>
                                    <Input id="review-rating" name="rating" type="number" min="1" max="5" defaultValue={currentItem?.rating || 5} required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="review-comment">Comment</Label>
                                    <Textarea id="review-comment" name="comment" defaultValue={currentItem?.comment} placeholder="Customer feedback…" required />
                                </div>
                            </>
                        )}
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button type="submit">Save changes</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <ConfirmDialog
                open={Boolean(deleteTarget)}
                onOpenChange={(open) => !open && setDeleteTarget(null)}
                title="Remove this item?"
                description="This item will be removed from the home page preview list."
                confirmLabel="Remove"
                onConfirm={confirmDelete}
            />
        </div>
    );
}
