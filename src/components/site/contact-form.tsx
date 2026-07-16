"use client";

import * as React from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { verticals } from "@/lib/content";

type FormState = {
  name: string;
  email: string;
  company: string;
  practiceArea: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  practiceArea: "",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = React.useState<FormState>(initialState);
  const [errors, setErrors] = React.useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = React.useState(false);

  function validate(v: FormState) {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!v.name.trim()) next.name = "Please enter your name.";
    if (!v.email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) next.email = "Enter a valid email address.";
    if (!v.message.trim()) next.message = "Tell us briefly what you need.";
    return next;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      // NOTE: no backend is wired up yet — connect this to an API route / email
      // service (e.g. Resend) or CRM webhook before going live.
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <div className="border-border flex flex-col items-start gap-4 rounded-sm border p-10">
        <CheckCircle2 aria-hidden className="text-brand h-8 w-8" />
        <h2 className="font-display text-2xl tracking-tight">Message received.</h2>
        <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
          Thank you, {values.name.split(" ")[0]}. A member of the EWX team will respond to{" "}
          {values.email} within two business days.
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="text-destructive text-xs">
              {errors.name}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Work email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="text-destructive text-xs">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="company">Company</Label>
          <Input
            id="company"
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => setValues((v) => ({ ...v, company: e.target.value }))}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="practice-area">Practice area of interest</Label>
          <Select
            value={values.practiceArea}
            onValueChange={(val) => setValues((v) => ({ ...v, practiceArea: val ?? "" }))}
          >
            <SelectTrigger id="practice-area" className="w-full">
              <SelectValue placeholder="Select a vertical" />
            </SelectTrigger>
            <SelectContent>
              {verticals.map((v) => (
                <SelectItem key={v.slug} value={v.slug}>
                  {v.shortName}
                </SelectItem>
              ))}
              <SelectItem value="not-sure">Not sure yet</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="message">How can we help?</Label>
        <Textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" className="text-destructive text-xs">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="focus-visible:ring-brand group bg-foreground text-background mt-2 inline-flex w-fit items-center gap-2 rounded-sm px-6 py-3.5 text-sm font-medium transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        Send message
        <ArrowUpRight
          aria-hidden
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </button>
    </form>
  );
}
