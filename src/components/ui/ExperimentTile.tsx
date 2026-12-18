"use client";

import type { ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

type Props = { title: string; summary: string; accentColor: string; children: ReactNode };

export function ExperimentTile({ title, summary, accentColor, children }: Props) {
  const bg = `linear-gradient(135deg, color-mix(in srgb, ${accentColor} 28%, transparent), color-mix(in srgb, var(--color-lavender) 30%, transparent))`;

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button type="button" className="frosted caustic marquee-item w-60 shrink-0 p-3 text-left md:w-72">
          <span className="block aspect-square rounded-xl" style={{ background: bg }} />
          <span className="mt-3 block font-semibold">{title}</span>
          <span className="block text-sm text-muted">{summary}</span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-obsidian/40 backdrop-blur-sm" />
        <Dialog.Content className="frosted fixed top-1/2 left-1/2 z-50 w-[calc(100%-2.5rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-3xl p-6 md:p-8">
          <Dialog.Title asChild>
            <h3>{title}</h3>
          </Dialog.Title>
          <Dialog.Description className="mt-1 text-muted">{summary}</Dialog.Description>
          <div className="prose-case mt-4">{children}</div>
          <Dialog.Close asChild>
            <button
              type="button"
              aria-label="Close preview"
              className="frosted absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full"
            >
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
