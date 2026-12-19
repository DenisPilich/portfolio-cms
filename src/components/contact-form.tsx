"use client";

import { useActionState } from "react";
import { submitContactAction } from "@/actions/contact";
import { initialActionState } from "@/lib/action-state";
import {
  FieldError,
  FormMessage,
  Input,
  Label,
  Textarea,
} from "@/components/ui/field";

/**
 * Форма обратной связи.
 *
 * После успешной отправки форму сменяет сообщение: повторно отправлять
 * то же самое незачем, а так видно, что всё получилось.
 */
export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactAction,
    initialActionState,
  );

  if (state.status === "success") {
    return (
      <div className="border border-emerald-400/40 bg-emerald-400/10 p-6">
        <p className="font-medium text-emerald-300">
          Message sent
        </p>
        <p className="mt-2 text-sm text-muted-foreground">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <FormMessage status={state.status} message={state.message} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Your name</Label>
          <Input id="name" name="name" required placeholder="John" />
          <FieldError errors={state.fieldErrors?.name} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email for a reply</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="john@example.com"
          />
          <FieldError errors={state.fieldErrors?.email} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="Tell me what you need built, or just ask a question."
        />
        <FieldError errors={state.fieldErrors?.message} />
      </div>

      {/*
        Ловушка для ботов. Скрыта от людей: поле вне потока и с aria-hidden,
        поэтому ни мышь, ни клавиатура, ни скринридер до него не доберутся.
      */}
      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="border border-primary bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background disabled:opacity-60"
      >
        {isPending ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
