"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Container } from "@/components/ui/Container";

const newsletterSchema = z.object({
  email: z.string().min(1, "Email is required.").email("Please enter a valid email address."),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

export function NewsletterSection() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: NewsletterValues) => {
    setStatus("idle");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="newsletter" className="bg-white py-20 sm:py-24">
      <Container>
        <div className="border border-border bg-warm/50 px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.22em] text-champagne uppercase">
              Newsletter
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
              Stay Ahead of What&apos;s Next.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              Get updates on new arrivals, technology highlights and selected offers.
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mx-auto mt-8 max-w-xl"
              noValidate
            >
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="flex-1 text-left">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email address"
                    className="h-12 w-full border border-border bg-white px-4 text-sm text-charcoal outline-none transition placeholder:text-muted focus:border-charcoal focus:ring-2 focus:ring-champagne/20"
                    aria-invalid={errors.email ? "true" : "false"}
                    aria-describedby={errors.email ? "newsletter-email-error" : "newsletter-demo-note"}
                    {...register("email")}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex h-12 items-center justify-center rounded-sm bg-charcoal px-6 text-sm font-medium text-white transition hover:bg-[#2a2a2a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Subscribing..." : "Subscribe"}
                </button>
              </div>

              {errors.email ? (
                <p id="newsletter-email-error" className="mt-3 text-sm text-error" role="status">
                  {errors.email.message}
                </p>
              ) : null}

              {status === "success" ? (
                <p className="mt-3 text-sm text-success" role="status">
                  You&apos;re on the list. We&apos;ll be in touch with new arrivals and selected
                  offers.
                </p>
              ) : null}
              {status === "error" ? (
                <p className="mt-3 text-sm text-error" role="status">
                  Something went wrong. Please try again.
                </p>
              ) : null}

              <p id="newsletter-demo-note" className="mt-4 text-xs leading-6 text-muted">
                Demonstration storefront. Subscriptions are stored in the ELEVARO demo database and
                are not connected to a live email service.
              </p>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
