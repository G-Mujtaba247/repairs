import React, { useCallback, useEffect, useState } from 'react'
import WebLayout from '../layouts/WebLayout'
import { Mail, Phone, MapPin, Send, CheckCircle2Icon, AlertCircle } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import axios from 'axios'

import { BOOKING_CREATE, CONTACTUS_DETAIL } from '../resources/server_apis'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { validateEmail, validatePhone } from '../lib/validations'
import { repairCategories } from '../resources/designSystem'
import { contactContent, homeContent } from '../data/siteContent'

const Contact = () => {
    const [contactUs, setContactUs] = useState({});
    const [faqs, setFAQS] = useState([]);
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const [ emailMessage, setEmailMessage ] = useState('')
    const [category, setCategory] = useState('');
    const [loading, setLoading] = useState(false);
    const [contactLoading, setContactLoading] = useState(true);
    const [contactError, setContactError] = useState('');
    const [categoryError, setCategoryError] = useState('');

    const fetchContactDetails = useCallback(async () => {
        setContactLoading(true);
        setContactError('');
        try {
            const response = await axios.get(CONTACTUS_DETAIL);
            const details = response.data?.contactUs?.[0];
            if (response.data?.status === true && details) {
                setContactUs(details);
                setFAQS(Array.isArray(details.faqs) ? details.faqs : []);
            } else {
                throw new Error('Contact details are unavailable.');
            }
        } catch {
            setContactError('Contact details are temporarily unavailable. You can still submit a repair request.');
        } finally {
            setContactLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchContactDetails();
    }, [fetchContactDetails]);

    const handleSubmitBooking = async (data) => {
        if (!category) {
            setCategoryError('Select a device category.');
            return;
        }

        try {
            setLoading(true);
            setCategoryError('');
            const bookingDetails = {
                firstName: data.firstName.trim(),
                lastName: data.lastName.trim(),
                email: data.email.trim(),
                phone: data.phone.trim(),
                issue: data.applianceIssue?.trim() || '',
                message: data.message.trim(),
                category: category
            }

            const response = await axios.post(BOOKING_CREATE, bookingDetails)
            if (response.data?.status === true) {
                const message = response.data?.message || 'Your request was received.';
                toast.success(message);
                setEmailMessage(message);
                reset();
                setCategory('');
            } else {
                throw new Error(response.data?.message || 'Unable to submit your repair request.');
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message || error.message || "Network error";
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    }

    return (
        <WebLayout>
            <div className="min-h-screen bg-background text-foreground">
                {/* Banner Section */}
                <section className="flex min-h-[260px] w-full items-center justify-center overflow-hidden bg-primary px-4 py-14 text-primary-foreground">
                    <div className="mx-auto max-w-3xl text-center">
                        <h1 className="mb-4 text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl">
                            {contactContent.title}
                        </h1>
                        <p className="mx-auto max-w-2xl text-lg text-primary-foreground/85 sm:text-xl">
                            {contactContent.description}
                        </p>
                    </div>
                </section>

                <div className="container mx-auto space-y-16 px-4 py-12 md:py-20">
                    {/* Contact Info & Form Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        {/* Contact Information */}
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-3xl font-bold tracking-tight mb-4">Get in Touch</h2>
                                <p className="text-lg text-muted-foreground">
                                    Use the form to share your contact details and repair information.
                                </p>
                            </div>

                            <div className="space-y-6">
                                {contactError && (
                                    <Alert role="status" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                        <div className="flex items-start gap-2.5">
                                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                                            <div>
                                                <AlertTitle>Contact details unavailable</AlertTitle>
                                                <AlertDescription>{contactError}</AlertDescription>
                                            </div>
                                        </div>
                                        <Button type="button" variant="outline" size="sm" onClick={fetchContactDetails} className="shrink-0">
                                            Try again
                                        </Button>
                                    </Alert>
                                )}
                                {contactLoading && (
                                    <div className="space-y-3" aria-label="Loading contact details">
                                        <div className="h-20 animate-pulse rounded-xl bg-muted" />
                                        <div className="h-20 animate-pulse rounded-xl bg-muted" />
                                    </div>
                                )}
                                {!contactLoading && contactUs.email && (
                                <Card className="border-border bg-card shadow-sm">
                                    <CardContent className="flex items-center gap-4 p-6">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                                            <Mail className="h-6 w-6" aria-hidden="true" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-lg">Email Us</h3>
                                            <a className="inline-flex min-h-11 items-center text-muted-foreground underline-offset-4 hover:text-foreground hover:underline" href={`mailto:${contactUs.email}`}>{contactUs.email}</a>
                                        </div>
                                    </CardContent>
                                </Card>
                                )}

                                {!contactLoading && contactUs.phone && (
                                <Card className="border-border bg-card shadow-sm">
                                    <CardContent className="flex items-center gap-4 p-6">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                                            <Phone className="h-6 w-6" aria-hidden="true" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-lg">Call Us</h3>
                                            <a className="inline-flex min-h-11 items-center text-muted-foreground underline-offset-4 hover:text-foreground hover:underline" href={`tel:${contactUs.phone}`}>{contactUs.phone}</a>
                                        </div>
                                    </CardContent>
                                </Card>
                                )}

                                {!contactLoading && contactUs.address && (
                                <Card className="border-border bg-card shadow-sm">
                                    <CardContent className="flex items-center gap-4 p-6">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                                            <MapPin className="h-6 w-6" aria-hidden="true" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-lg">Address</h3>
                                            <p className="text-muted-foreground">
                                                {contactUs.address}
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>
                                )}
                            </div>
                        </div>

                        {/* Contact Form */}
                        <Card className="shadow-lg border-muted/40">
                            <CardHeader>
                                { emailMessage &&
                                <Alert>
                                    <CheckCircle2Icon />
                                    <AlertTitle>Repair request submitted</AlertTitle>
                                    <AlertDescription>
                                    {emailMessage}
                                    </AlertDescription>
                                </Alert>
                                }
                                <CardTitle className="text-2xl">Request a repair</CardTitle>
                                <CardDescription>
                                    Complete the form to send your repair details.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit(handleSubmitBooking)} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="firstName">First name</Label>
                                            <Input {...register('firstName', { validate: value => value.trim() ? true : 'First name is required.' })} id="firstName" autoComplete="given-name" aria-invalid={Boolean(errors.firstName)} aria-describedby={errors.firstName ? 'firstName-error' : undefined} />
                                            {errors.firstName && <p id="firstName-error" className="text-sm text-destructive" role="alert">{errors.firstName.message}</p>}
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="lastName">Last name</Label>
                                            <Input {...register('lastName', { validate: value => value.trim() ? true : 'Last name is required.' })} id="lastName" autoComplete="family-name" aria-invalid={Boolean(errors.lastName)} aria-describedby={errors.lastName ? 'lastName-error' : undefined} />
                                            {errors.lastName && <p id="lastName-error" className="text-sm text-destructive" role="alert">{errors.lastName.message}</p>}
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input {...register('email', { validate: value => !value.trim() ? 'Email is required.' : validateEmail(value) || 'Enter a valid email address.' })} id="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />
                                        {errors.email && <p id="email-error" className="text-sm text-destructive" role="alert">{errors.email.message}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Phone number</Label>
                                        <Input {...register('phone', { validate: value => !value.trim() ? 'Phone number is required.' : validatePhone(value) || 'Enter a valid phone number.' })} id="phone" type="tel" autoComplete="tel" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} />
                                        {errors.phone && <p id="phone-error" className="text-sm text-destructive" role="alert">{errors.phone.message}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="device-category">Device category</Label>
                                        <Select onValueChange={(value) => { setCategory(value); setCategoryError(''); }} value={category}>
                                            <SelectTrigger id="device-category" className="min-h-11 w-full" aria-invalid={Boolean(categoryError)} aria-describedby={categoryError ? 'category-error' : undefined}>
                                                <SelectValue placeholder="Select a category" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    <SelectLabel>Categories</SelectLabel>
                                                    {repairCategories.map((repairCategory) => (
                                                        <SelectItem key={repairCategory.id} value={repairCategory.name}>
                                                            {repairCategory.name}
                                                        </SelectItem>
                                                    ))}
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                        {categoryError && <p id="category-error" className="text-sm text-destructive" role="alert">{categoryError}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="subject">Main issue</Label>
                                        <Input {...register('applianceIssue')} id="subject" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="message">Message</Label>
                                        <Textarea
                                            {...register('message', { validate: value => value.trim() ? true : 'Describe the repair you need.' })}
                                            id="message"
                                            aria-invalid={Boolean(errors.message)}
                                            aria-describedby={errors.message ? 'message-error' : undefined}
                                            className="min-h-[150px]"
                                        />
                                        {errors.message && <p id="message-error" className="text-sm text-destructive" role="alert">{errors.message.message}</p>}
                                    </div>
                                    <Button type="submit" className="min-h-11 w-full md:w-auto" loading={loading}>
                                        {!loading && <Send className="mr-2 h-4 w-4" aria-hidden="true" />}
                                        {loading ? 'Sending request…' : contactContent.submitLabel}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>

                    {/* FAQs & Map Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-10">
                        {/* FAQs */}
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-3xl font-bold tracking-tight mb-4">Frequently Asked Questions</h2>
                                <p className="text-muted-foreground">
                                    Find answers to common questions about our repair services.
                                </p>
                            </div>

                            <Accordion type="single" collapsible className="w-full">
                                {(faqs.length > 0 ? faqs : homeContent.faqs).map((faq, index) => (
                                    <AccordionItem key={index} value={`item-${index}`}>
                                        <AccordionTrigger className="text-left text-lg font-medium">
                                            {faq.question}
                                        </AccordionTrigger>
                                        <AccordionContent className="text-muted-foreground text-base">
                                            {faq.answer}
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </div>

                        {/* Map */}
                        {contactUs.map && (
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-3xl font-bold tracking-tight mb-4">{contactContent.locationTitle}</h2>
                                <p className="text-muted-foreground">{contactUs.address}</p>
                            </div>
                            <div className="h-[320px] w-full overflow-hidden rounded-xl border border-border shadow-sm sm:h-[400px]">
                                <iframe
                                    src={contactUs.map}
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title={contactUs.address ? `Map showing ${contactUs.address}` : 'Map showing service location'}
                                ></iframe>
                            </div>
                        </div>
                        )}
                    </div>
                </div>
            </div>
        </WebLayout>
    )
}

export default Contact