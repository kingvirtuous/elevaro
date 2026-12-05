"use client";

import { useActionState } from "react";
import { AlertCircle, CreditCard, Loader2, Lock, Truck } from "lucide-react";
import { placeOrderAction } from "@/app/checkout/actions";
import {
  initialCheckoutState,
  type CheckoutActionState,
} from "@/lib/commerce/action-state";

interface CheckoutFormProps {
  defaultFullName: string;
  defaultEmail: string;
}

const inputClass =
  "mt-1.5 h-11 w-full rounded-sm border border-border bg-white px-3 text-sm text-charcoal outline-none transition placeholder:text-muted/60 focus:border-charcoal focus-visible:ring-2 focus-visible:ring-champagne";

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages || messages.length === 0) return null;

  return (
    <p className="mt-1.5 text-xs text-error" role="alert">
      {messages[0]}
    </p>
  );
}

export function CheckoutForm({ defaultFullName, defaultEmail }: CheckoutFormProps) {
  const [state, formAction, isPending] = useActionState<CheckoutActionState, FormData>(
    placeOrderAction,
    initialCheckoutState,
  );

  const values = state.values;
  const errors = state.fieldErrors ?? {};
  const paymentMethod = values?.paymentMethod ?? "card";

  return (
    <form action={formAction} className="space-y-10" noValidate>
      {state.status === "error" && state.message ? (
        <div
          role="alert"
          className="flex items-start gap-3 border border-error/30 bg-error/5 p-4 text-sm text-error"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{state.message}</p>
        </div>
      ) : null}

      <fieldset className="border border-border bg-white p-6 sm:p-8">
        <legend className="px-2 text-xs font-semibold tracking-[0.16em] text-charcoal uppercase">
          Contact details
        </legend>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="text-sm font-medium text-charcoal">
              Full name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              defaultValue={values?.fullName ?? defaultFullName}
              aria-invalid={errors.fullName ? true : undefined}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              className={inputClass}
            />
            <div id="fullName-error">
              <FieldError messages={errors.fullName} />
            </div>
          </div>
          <div>
            <label htmlFor="email" className="text-sm font-medium text-charcoal">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              defaultValue={values?.email ?? defaultEmail}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={inputClass}
            />
            <div id="email-error">
              <FieldError messages={errors.email} />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="phone" className="text-sm font-medium text-charcoal">
              Phone number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              defaultValue={values?.phone ?? ""}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className={inputClass}
            />
            <div id="phone-error">
              <FieldError messages={errors.phone} />
            </div>
          </div>
        </div>
      </fieldset>

      <fieldset className="border border-border bg-white p-6 sm:p-8">
        <legend className="px-2 text-xs font-semibold tracking-[0.16em] text-charcoal uppercase">
          Delivery address
        </legend>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="addressLine1" className="text-sm font-medium text-charcoal">
              Street address
            </label>
            <input
              id="addressLine1"
              name="addressLine1"
              type="text"
              autoComplete="address-line1"
              defaultValue={values?.addressLine1 ?? ""}
              aria-invalid={errors.addressLine1 ? true : undefined}
              aria-describedby={errors.addressLine1 ? "addressLine1-error" : undefined}
              className={inputClass}
            />
            <div id="addressLine1-error">
              <FieldError messages={errors.addressLine1} />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="addressLine2" className="text-sm font-medium text-charcoal">
              Apartment, suite, etc.{" "}
              <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="addressLine2"
              name="addressLine2"
              type="text"
              autoComplete="address-line2"
              defaultValue={values?.addressLine2 ?? ""}
              aria-invalid={errors.addressLine2 ? true : undefined}
              aria-describedby={errors.addressLine2 ? "addressLine2-error" : undefined}
              className={inputClass}
            />
            <div id="addressLine2-error">
              <FieldError messages={errors.addressLine2} />
            </div>
          </div>
          <div>
            <label htmlFor="city" className="text-sm font-medium text-charcoal">
              City
            </label>
            <input
              id="city"
              name="city"
              type="text"
              autoComplete="address-level2"
              defaultValue={values?.city ?? ""}
              aria-invalid={errors.city ? true : undefined}
              aria-describedby={errors.city ? "city-error" : undefined}
              className={inputClass}
            />
            <div id="city-error">
              <FieldError messages={errors.city} />
            </div>
          </div>
          <div>
            <label htmlFor="state" className="text-sm font-medium text-charcoal">
              State / region
            </label>
            <input
              id="state"
              name="state"
              type="text"
              autoComplete="address-level1"
              defaultValue={values?.state ?? ""}
              aria-invalid={errors.state ? true : undefined}
              aria-describedby={errors.state ? "state-error" : undefined}
              className={inputClass}
            />
            <div id="state-error">
              <FieldError messages={errors.state} />
            </div>
          </div>
          <div>
            <label htmlFor="postalCode" className="text-sm font-medium text-charcoal">
              Postal code{" "}
              <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="postalCode"
              name="postalCode"
              type="text"
              autoComplete="postal-code"
              defaultValue={values?.postalCode ?? ""}
              aria-invalid={errors.postalCode ? true : undefined}
              aria-describedby={errors.postalCode ? "postalCode-error" : undefined}
              className={inputClass}
            />
            <div id="postalCode-error">
              <FieldError messages={errors.postalCode} />
            </div>
          </div>
          <div>
            <label htmlFor="country" className="text-sm font-medium text-charcoal">
              Country
            </label>
            <input
              id="country"
              name="country"
              type="text"
              autoComplete="country-name"
              defaultValue={values?.country ?? "Nigeria"}
              aria-invalid={errors.country ? true : undefined}
              aria-describedby={errors.country ? "country-error" : undefined}
              className={inputClass}
            />
            <div id="country-error">
              <FieldError messages={errors.country} />
            </div>
          </div>
        </div>
      </fieldset>

      <fieldset className="border border-border bg-white p-6 sm:p-8">
        <legend className="px-2 text-xs font-semibold tracking-[0.16em] text-charcoal uppercase">
          Payment
        </legend>
        <p className="mt-3 text-sm leading-6 text-muted">
          Payments in this demonstration store are simulated. No real card is charged.
        </p>
        <div className="mt-4 grid gap-3">
          <label
            className={`flex cursor-pointer items-start gap-3 border p-4 transition ${
              paymentMethod === "card"
                ? "border-charcoal bg-warm/40"
                : "border-border hover:border-[#d9d9d4]"
            }`}
          >
            <input
              type="radio"
              name="paymentMethod"
              value="card"
              defaultChecked={paymentMethod === "card"}
              className="mt-1 h-4 w-4 accent-charcoal"
            />
            <span className="flex-1">
              <span className="flex items-center gap-2 text-sm font-semibold text-charcoal">
                <CreditCard className="h-4 w-4 text-champagne" aria-hidden="true" />
                Card payment (demo)
                <span className="border border-border bg-warm px-2 py-0.5 text-[10px] font-medium tracking-[0.08em] text-muted uppercase">
                  Simulated
                </span>
              </span>
              <span className="mt-1 block text-xs leading-5 text-muted">
                Confirms instantly in this demo and marks the order as paid.
              </span>
            </span>
          </label>

          <label
            className={`flex cursor-pointer items-start gap-3 border p-4 transition ${
              paymentMethod === "pay-on-delivery"
                ? "border-charcoal bg-warm/40"
                : "border-border hover:border-[#d9d9d4]"
            }`}
          >
            <input
              type="radio"
              name="paymentMethod"
              value="pay-on-delivery"
              defaultChecked={paymentMethod === "pay-on-delivery"}
              className="mt-1 h-4 w-4 accent-charcoal"
            />
            <span className="flex-1">
              <span className="flex items-center gap-2 text-sm font-semibold text-charcoal">
                <Truck className="h-4 w-4 text-champagne" aria-hidden="true" />
                Pay on delivery
              </span>
              <span className="mt-1 block text-xs leading-5 text-muted">
                The order is created with payment pending until delivery.
              </span>
            </span>
          </label>
        </div>
        <FieldError messages={errors.paymentMethod} />
      </fieldset>

      <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="inline-flex items-center gap-2 text-xs text-muted">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          Your details are stored securely for this demonstration order.
        </p>
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-charcoal px-6 text-sm font-medium text-white transition hover:bg-[#2a2a2a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Placing order...
            </>
          ) : (
            "Place order"
          )}
        </button>
      </div>
    </form>
  );
}
