"use client";

import { useActionState } from "react";
import { updateCustomerRoleAction } from "@/app/admin/actions";
import {
  initialOrderActionState,
  type OrderActionState,
} from "@/lib/admin/action-state";
import type { UserRole } from "@/types/auth";

interface CustomerRoleControlProps {
  userId: string;
  role: UserRole;
  isSelf: boolean;
  locked?: boolean;
  lockLabel?: string;
}

export function CustomerRoleControl({
  userId,
  role,
  isSelf,
  locked = false,
  lockLabel,
}: CustomerRoleControlProps) {
  const [state, formAction, isPending] = useActionState<OrderActionState, FormData>(
    updateCustomerRoleAction,
    initialOrderActionState,
  );

  const isLocked = isSelf || locked;

  if (isLocked) {
    return (
      <div className="flex items-center gap-2">
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[0.08em] uppercase ${
            role === "admin" ? "bg-charcoal text-white" : "bg-warm text-charcoal"
          }`}
        >
          {role === "admin" ? "Admin" : "Customer"}
        </span>
        <span className="text-[11px] text-muted">
          {lockLabel ?? (isSelf ? "You" : "Locked")}
        </span>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col items-start gap-2">
      <input type="hidden" name="userId" value={userId} />
      <div className="flex items-center gap-2">
        <label htmlFor={`role-${userId}`} className="sr-only">
          Account role
        </label>
        <select
          id={`role-${userId}`}
          name="role"
          defaultValue={role}
          className="h-9 border border-border bg-white px-2 text-xs text-charcoal outline-none focus:border-charcoal"
        >
          <option value="customer">Customer</option>
          <option value="admin">Admin</option>
        </select>
        <button
          type="submit"
          disabled={isPending}
          className="text-[11px] font-semibold tracking-[0.08em] text-charcoal uppercase underline decoration-border underline-offset-4 transition hover:text-champagne disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "Saving..." : "Save"}
        </button>
      </div>
      {state.status !== "idle" && state.message ? (
        <p
          role="status"
          className={`text-[11px] ${state.status === "success" ? "text-success" : "text-error"}`}
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
