"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faLocationDot,
  faClock,
  faCalendarCheck,
  faPaperPlane,
  faCircleCheck,
  faCircleExclamation,
} from "@fortawesome/free-solid-svg-icons";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SERVICES, SITE_CONFIG } from "@/lib/data";

const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .max(20, "Phone number is too long"),
  service: z.string().min(1, "Please select a service"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message is too long"),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  async function onSubmit(data: ContactForm) {
    setError(null);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || "Something went wrong");
      }
      setSubmitted(true);
      reset();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to submit. Please try again."
      );
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-50 via-white to-amber-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Contact Us
          </h1>
          <div className="gradient-divider mx-auto mb-4" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to start your recovery journey? Fill out the form below and
            our team will get back to you within 24 hours — often sooner.
          </p>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="glass-card p-10 text-center">
                  <FontAwesomeIcon
                    icon={faCircleCheck}
                    className="h-12 w-12 text-teal-500 mb-4"
                  />
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">
                    Thank You!
                  </h2>
                  <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                    Your message has been received. A member of our team will
                    reach out to you within 24 hours to discuss your needs and
                    schedule your first visit.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="glass-card p-8 space-y-6"
                >
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    Request an Appointment
                  </h2>

                  {error && (
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 text-red-700 text-sm">
                      <FontAwesomeIcon
                        icon={faCircleExclamation}
                        className="h-4 w-4 shrink-0"
                      />
                      {error}
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        placeholder="Jane Smith"
                        {...register("name")}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="jane@example.com"
                        {...register("email")}
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="(555) 123-4567"
                        {...register("phone")}
                        aria-invalid={!!errors.phone}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    {/* Service Select */}
                    <div>
                      <label
                        htmlFor="service"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Service Interested In *
                      </label>
                      <Select
                        onValueChange={(v: string | null) =>
                          setValue("service", v || "", { shouldValidate: true })
                        }
                      >
                        <SelectTrigger id="service" className="w-full">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {SERVICES.map((s) => (
                            <SelectItem key={s.slug} value={s.slug}>
                              {s.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.service && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.service.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      rows={5}
                      placeholder="Tell us about your condition, goals, and any questions you have..."
                      {...register("message")}
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full gap-2"
                  >
                    <FontAwesomeIcon
                      icon={isSubmitting ? faCircleCheck : faPaperPlane}
                      className="h-4 w-4"
                    />
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-1">
              <div className="glass-card p-6 sticky top-24 space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  Get In Touch
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <FontAwesomeIcon
                      icon={faPhone}
                      className="h-4 w-4 text-teal-500 mt-0.5 shrink-0"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Phone
                      </p>
                      <a
                        href={`tel:${SITE_CONFIG.phone}`}
                        className="text-sm text-muted-foreground hover:text-teal-600 transition-colors"
                      >
                        {SITE_CONFIG.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <FontAwesomeIcon
                      icon={faEnvelope}
                      className="h-4 w-4 text-teal-500 mt-0.5 shrink-0"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Email
                      </p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="text-sm text-muted-foreground hover:text-teal-600 transition-colors"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <FontAwesomeIcon
                      icon={faLocationDot}
                      className="h-4 w-4 text-teal-500 mt-0.5 shrink-0"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Service Area
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {SITE_CONFIG.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <FontAwesomeIcon
                      icon={faClock}
                      className="h-4 w-4 text-teal-500 mt-0.5 shrink-0"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Hours
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Mon–Fri: 8AM–6PM
                        <br />
                        Sat: 9AM–1PM
                        <br />
                        Sun: Closed
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <strong>Need immediate help?</strong> Call us directly at{" "}
                    <a
                      href={`tel:${SITE_CONFIG.phone}`}
                      className="text-teal-600 font-medium"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                    . We typically can schedule your first visit within 24-48
                    hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
