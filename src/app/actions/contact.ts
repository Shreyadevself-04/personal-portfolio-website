"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { z } from "zod";
import { contactSchema, type ContactField, type ContactState } from "@/lib/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
// Per-instance memory: a basic guard, not a global limit on serverless hosts.
const hits = new Map<string, number[]>();

function isLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  if (formData.get("company")) return { status: "success", message: "Thanks, your message is on its way." }; // honeypot

  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    idea: String(formData.get("idea") ?? ""),
  };

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors = z.flattenError(parsed.error).fieldErrors;
    const errors: Partial<Record<ContactField, string>> = {};
    for (const key of Object.keys(fieldErrors) as ContactField[]) errors[key] = fieldErrors[key]?.[0];
    return { status: "error", message: "Check the highlighted fields.", errors, values };
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isLimited(ip)) return { status: "error", message: "Too many messages. Try again in a few minutes.", values };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to)
    return { status: "error", message: "The form isn't set up yet. Use the email address above.", values };

  const { name, email, idea } = parsed.data;
  const { error } = await new Resend(apiKey).emails.send({
    from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
    to,
    replyTo: email,
    subject: `Portfolio inquiry from ${name.replace(/[\r\n]+/g, " ")}`,
    text: `From: ${name} <${email}>\n\n${idea}`,
  });

  if (error)
    return {
      status: "error",
      message: "Couldn't send your message. Try again or use the email address above.",
      values,
    };
  return { status: "success", message: "Thanks, your message is on its way." };
}
