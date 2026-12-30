import React, { useCallback, useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import {
    AlertCircle,
    Bug,
    CalendarDays,
    Layers2,
    Mail,
    MessageSquareText,
    Phone,
    RefreshCw,
    Search,
    Trash2,
    User,
} from 'lucide-react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import Skeleton from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import ConfirmDialog from '@/components/ConfirmDialog';
import { ALL_BOOKINGS, DELETE_BOOKING, UPDATE_BOOKING } from '@/resources/server_apis';
import { getBookingStatusMeta } from '@/resources/designSystem';
import { formatDateTime, pluralize } from '@/lib/formatters';

const statusOptions = [
    { value: 'pending', label: 'Pending' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'processing', label: 'Processing' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' },
];

export default function Booking() {
    const [bookings, setBookings] = useState([]);
    const [selectedBookings, setSelectedBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [query, setQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [updatingId, setUpdatingId] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null); // { mode: 'single' | 'bulk', id?: string }
    const [deleting, setDeleting] = useState(false);

    const fetchBookings = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const response = await axios.get(ALL_BOOKINGS);
            setBookings(Array.isArray(response.data?.bookings) ? response.data.bookings : []);
        } catch {
            setError('Unable to load bookings. Please check your connection and try again.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchBookings();
    }, [fetchBookings]);

    const filteredBookings = useMemo(() => {
        const q = query.trim().toLowerCase();
        return bookings.filter((booking) => {
            const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
            const fullName = `${booking.firstName || ''} ${booking.lastName || ''}`.trim();
            const matchesQuery = !q || [fullName, booking.email, booking.phone, booking.category, booking.issue, booking.message]
                .filter(Boolean)
                .some((val) => String(val).toLowerCase().includes(q));
            return matchesStatus && matchesQuery;
        });
    }, [bookings, query, statusFilter]);

    const allFilteredSelected =
        filteredBookings.length > 0 &&
        filteredBookings.every((booking) => selectedBookings.includes(booking._id));

    const handleSelectAll = (checked) => {
        if (checked) {
            setSelectedBookings(filteredBookings.map((booking) => booking._id));
        } else {
            setSelectedBookings([]);
        }
    };

    const handleSelectBooking = (bookingId, checked) => {
        setSelectedBookings((prev) =>
            checked ? [...new Set([...prev, bookingId])] : prev.filter((id) => id !== bookingId)
        );
    };

    const handleBookingStatusChange = async (bookingId, status) => {
        setUpdatingId(bookingId);
        try {
            const response = await axios.patch(UPDATE_BOOKING, { bookingId, status });
            if (response.data?.status === true) {
                toast.success(response.data.message || 'Booking status updated.');
                setBookings((prev) =>
                    prev.map((item) => (item._id === bookingId ? { ...item, status } : item))
                );
            } else {
                toast.error(response.data?.message || 'Unable to update booking status.');
            }
        } catch {
            toast.error('Unable to update booking status. Please try again.');
        } finally {
            setUpdatingId(null);
        }
    };

    const confirmDelete = async () => {
        if (!deleteTarget) return;
        setDeleting(true);
        try {
            if (deleteTarget.mode === 'single') {
                const response = await axios.delete(`${DELETE_BOOKING}/${deleteTarget.id}`);
                if (response.data?.status === true) {
                    toast.success(response.data.message || 'Booking deleted.');
                    setSelectedBookings((prev) => prev.filter((id) => id !== deleteTarget.id));
                    await fetchBookings();
                } else {
                    toast.error(response.data?.message || 'Unable to delete booking.');
                }
            } else {
                await Promise.all(selectedBookings.map((id) => axios.delete(`${DELETE_BOOKING}/${id}`)));
                toast.success(`Deleted ${pluralize(selectedBookings.length, 'booking')}.`);
                setSelectedBookings([]);
                await fetchBookings();
            }
        } catch {
            toast.error('Unable to delete the selected booking(s). Please try again.');
        } finally {
            setDeleting(false);
            setDeleteTarget(null);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Bookings</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Review incoming repair requests and update their status.
                    </p>
                </div>
                <Button type="button" variant="outline" size="sm" onClick={fetchBookings} disabled={loading} className="w-full sm:w-auto">
                    <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
                    Refresh
                </Button>
            </div>

            <Card>
                <CardHeader className="space-y-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <CardTitle className="text-lg">Booking list</CardTitle>
                            <CardDescription>
                                {loading ? 'Loading bookings…' : `${pluralize(filteredBookings.length, 'booking')} shown`}
                            </CardDescription>
                        </div>
                        {selectedBookings.length > 0 && (
                            <Button
                                type="button"
                                variant="destructive"
                                size="sm"
                                onClick={() => setDeleteTarget({ mode: 'bulk' })}
                                className="w-full sm:w-auto"
                            >
                                <Trash2 className="h-4 w-4" aria-hidden="true" />
                                Delete selected ({selectedBookings.length})
                            </Button>
                        )}
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="relative flex-1">
                            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                            <Input
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search by customer, email, category, or issue…"
                                aria-label="Search bookings"
                                className="h-10 pl-9 text-sm"
                            />
                        </div>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="h-10 w-full sm:w-48" aria-label="Filter bookings by status">
                                <SelectValue placeholder="All statuses" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All statuses</SelectItem>
                                {statusOptions.map((option) => (
                                    <SelectItem key={option.value} value={option.value}>
                                        {option.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>

                <CardContent className="p-0">
                    {error && (
                        <div className="m-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive sm:flex-row sm:items-center" role="alert">
                            <div className="flex items-start gap-2.5">
                                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                                <span>{error}</span>
                            </div>
                            <Button type="button" variant="outline" size="sm" onClick={fetchBookings}>
                                Try again
                            </Button>
                        </div>
                    )}

                    {loading && (
                        <div className="space-y-3 p-6" aria-label="Loading bookings">
                            {[0, 1, 2].map((row) => (
                                <div key={row} className="grid gap-3 rounded-lg border border-border p-4 sm:grid-cols-3">
                                    <Skeleton className="h-5 w-2/3" />
                                    <Skeleton className="h-12 w-full" />
                                    <Skeleton className="h-12 w-full" />
                                </div>
                            ))}
                        </div>
                    )}

                    {!loading && !error && filteredBookings.length > 0 && (
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader className="bg-muted/40">
                                    <TableRow>
                                        <TableHead className="w-12">
                                            <Checkbox
                                                checked={allFilteredSelected}
                                                onCheckedChange={handleSelectAll}
                                                aria-label="Select all visible bookings"
                                            />
                                        </TableHead>
                                        <TableHead className="w-12">#</TableHead>
                                        <TableHead className="min-w-44">Status</TableHead>
                                        <TableHead className="min-w-64">Customer</TableHead>
                                        <TableHead className="min-w-72">Repair details</TableHead>
                                        <TableHead className="w-16 text-right">Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredBookings.map((booking, index) => {
                                        const customerName = `${booking.firstName || ''} ${booking.lastName || ''}`.trim() || 'Unknown customer';
                                        const statusMeta = getBookingStatusMeta(booking.status);
                                        return (
                                            <TableRow key={booking._id || index}>
                                                <TableCell>
                                                    <Checkbox
                                                        checked={selectedBookings.includes(booking._id)}
                                                        onCheckedChange={(checked) => handleSelectBooking(booking._id, checked)}
                                                        aria-label={`Select booking for ${customerName}`}
                                                    />
                                                </TableCell>
                                                <TableCell className="font-medium text-muted-foreground">{index + 1}</TableCell>
                                                <TableCell>
                                                    <div className="space-y-2">
                                                        <Select
                                                            value={booking.status}
                                                            disabled={updatingId === booking._id}
                                                            onValueChange={(value) => handleBookingStatusChange(booking._id, value)}
                                                        >
                                                            <SelectTrigger className="h-9 w-full" aria-label={`Update status for ${customerName}`}>
                                                                <SelectValue placeholder="Select status" />
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                <SelectGroup>
                                                                    {statusOptions.map((option) => (
                                                                        <SelectItem key={option.value} value={option.value}>
                                                                            {option.label}
                                                                        </SelectItem>
                                                                    ))}
                                                                </SelectGroup>
                                                            </SelectContent>
                                                        </Select>
                                                        <Badge variant={statusMeta.variant}>{statusMeta.label}</Badge>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="space-y-1.5 rounded-lg border border-border/60 bg-muted/40 p-3 text-sm">
                                                        <p className="flex items-center gap-2 font-semibold text-foreground">
                                                            <User className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                                                            <span className="truncate">{customerName}</span>
                                                        </p>
                                                        {booking.email && (
                                                            <p className="flex items-center gap-2 text-muted-foreground">
                                                                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                                                <a href={`mailto:${booking.email}`} className="truncate hover:text-foreground hover:underline">
                                                                    {booking.email}
                                                                </a>
                                                            </p>
                                                        )}
                                                        {booking.phone && (
                                                            <p className="flex items-center gap-2 text-muted-foreground">
                                                                <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                                                <a href={`tel:${booking.phone}`} className="hover:text-foreground hover:underline">
                                                                    {booking.phone}
                                                                </a>
                                                            </p>
                                                        )}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="space-y-2 rounded-lg border border-border/60 bg-muted/40 p-3 text-sm">
                                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                                            <p className="flex items-center gap-2 font-semibold capitalize text-foreground">
                                                                <Layers2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                                                                {booking.category || 'General repair'}
                                                            </p>
                                                            {booking.createdAt && (
                                                                <span className="inline-flex items-center gap-1 rounded-md bg-card px-2 py-0.5 text-xs font-medium text-muted-foreground border border-border/60">
                                                                    <CalendarDays className="h-3 w-3 shrink-0" aria-hidden="true" />
                                                                    {formatDateTime(booking.createdAt)}
                                                                </span>
                                                            )}
                                                        </div>
                                                        {booking.issue && (
                                                            <p className="flex items-start gap-2 text-foreground">
                                                                <Bug className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                                                                <span>{booking.issue}</span>
                                                            </p>
                                                        )}
                                                        {booking.message && (
                                                            <div className="flex items-start gap-2 text-muted-foreground">
                                                                <MessageSquareText className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                                                <span className="line-clamp-3">{booking.message}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                                                        aria-label={`Delete booking for ${customerName}`}
                                                        onClick={() => setDeleteTarget({ mode: 'single', id: booking._id })}
                                                    >
                                                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })}
                                </TableBody>
                            </Table>
                        </div>
                    )}

                    {!loading && !error && filteredBookings.length === 0 && (
                        <div className="p-6">
                            <EmptyState
                                title={bookings.length === 0 ? 'No bookings yet' : 'No matching bookings'}
                                description={
                                    bookings.length === 0
                                        ? 'Incoming repair requests from the website will appear here.'
                                        : 'Try clearing your search or choosing another status filter.'
                                }
                                action={
                                    bookings.length > 0 && (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => {
                                                setQuery('');
                                                setStatusFilter('all');
                                            }}
                                        >
                                            Clear filters
                                        </Button>
                                    )
                                }
                            />
                        </div>
                    )}
                </CardContent>
            </Card>

            <ConfirmDialog
                open={Boolean(deleteTarget)}
                onOpenChange={(open) => !open && setDeleteTarget(null)}
                loading={deleting}
                title={
                    deleteTarget?.mode === 'bulk'
                        ? `Delete ${pluralize(selectedBookings.length, 'booking')}?`
                        : 'Delete this booking?'
                }
                description="This action cannot be undone. The booking record will be permanently removed."
                confirmLabel="Delete"
                onConfirm={confirmDelete}
            />
        </div>
    );
}
