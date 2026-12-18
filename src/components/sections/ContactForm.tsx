"use client";

import { useActionState, type ReactNode } from "react";
import { sendContact } from "@/app/actions/contact";
import { CausticButton } from "@/components/ui/CausticButton";
import type { ContactState } from "@/lib/contact";

const initial: ContactState = { status: "idle" };

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 border-l-2 border-vermilion pl-2 text-sm">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const v = state.values;
  const err = state.errors ?? {};

  return (
    <form action={action} noValidate className="mx-auto mt-10 grid max-w-xl gap-5 text-left">
      {/* honeypot: hidden from people and assistive tech, bots fill it */}
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" />

      <Field id="name" label="Name" error={err.name}>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          defaultValue={v?.name}
          aria-invalid={!!err.name}
          aria-describedby={err.name ? "name-error" : undefined}
          className="field"
        />
      </Field>
      <Field id="email" label="Email" error={err.email}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={v?.email}
          aria-invalid={!!err.email}
          aria-describedby={err.email ? "email-error" : undefined}
          className="field"
        />
      </Field>
      <Field id="idea" label="Project idea" error={err.idea}>
        <textarea
          id="idea"
          name="idea"
          rows={4}
          required
          defaultValue={v?.idea}
          aria-invalid={!!err.idea}
          aria-describedby={err.idea ? "idea-error" : undefined}
          className="field resize-y"
        />
      </Field>

      <div className="flex flex-wrap items-center gap-4">
        <CausticButton type="submit" disabled={pending}>
          {pending ? "Sending…" : "Send message"}
        </CausticButton>
        <p role="status" aria-live="polite" className="text-sm">
          {state.status !== "idle" ? state.message : ""}
        </p>
      </div>
    </form>
  );
}
