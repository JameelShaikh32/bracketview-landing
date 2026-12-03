"use client";

import { contactSubjects } from "@/app/data/contact";
import { supportEmail } from "@/app/data/legal";
import Button from "@/components/ui/Button";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

const fieldClasses =
    "w-full rounded-lg border border-border-subtle bg-canvas px-3.5 py-2.5 text-sm text-primary placeholder:text-muted transition-colors focus:border-accent focus:outline-none";

export default function ContactForm() {
    const [formState, setFormState] = useState<FormState>("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const [subject, setSubject] = useState("");

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setErrorMessage("");

        if (!subject) {
            setFormState("error");
            setErrorMessage("Please select a subject.");
            return;
        }

        setFormState("submitting");
        const form = event.currentTarget;
        const formData = new FormData(form);

        const payload = {
            name: String(formData.get("name") ?? ""),
            email: String(formData.get("email") ?? ""),
            subject,
            message: String(formData.get("message") ?? ""),
            company: String(formData.get("company") ?? ""),
        };

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = (await response.json()) as {
                success?: boolean;
                error?: string;
            };

            if (!response.ok) {
                throw new Error(data.error ?? "Something went wrong.");
            }

            form.reset();
            setSubject("");
            setFormState("success");
        } catch (error) {
            setFormState("error");
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Unable to send your message. Please try again.",
            );
        }
    };

    if (formState === "success") {
        return (
            <div className="flex min-h-95 flex-col items-center justify-center rounded-xl border border-border-subtle bg-surface p-8 text-center sm:p-12">
                <div className="inline-flex size-12 items-center justify-center rounded-full border border-accent-border bg-accent-soft text-accent">
                    <CheckCircle2 className="size-6" aria-hidden="true" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-semibold text-primary">
                    Message sent
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-secondary">
                    Thank you for contacting BracketView. We have sent a
                    confirmation to your inbox and will get in touch within 1–2
                    business days.
                </p>
                <div className="mt-6">
                    <Button
                        variant="secondary"
                        onClick={() => {
                            setSubject("");
                            setFormState("idle");
                        }}
                    >
                        Send another message
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-border-subtle bg-surface p-6 sm:p-8"
        >
            <h2 className="font-display text-2xl font-semibold text-primary">
                Send us a message
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
                Fill out the form and we will reply within 1–2 business days. A
                confirmation email will be sent to your inbox.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                    <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-secondary"
                    >
                        Full name
                    </label>
                    <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        maxLength={120}
                        autoComplete="name"
                        placeholder="Jane Developer"
                        className={fieldClasses}
                    />
                </div>

                <div>
                    <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-secondary"
                    >
                        Email address
                    </label>
                    <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        maxLength={254}
                        autoComplete="email"
                        placeholder="you@company.com"
                        className={fieldClasses}
                    />
                </div>

                <div className="sm:col-span-2">
                    <label
                        htmlFor="contact-subject"
                        className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-secondary"
                    >
                        Subject
                    </label>
                    <select
                        id="contact-subject"
                        name="subject"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className={fieldClasses}
                    >
                        <option value="" disabled>
                            Select a subject
                        </option>
                        {contactSubjects.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="sm:col-span-2">
                    <label
                        htmlFor="contact-message"
                        className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-secondary"
                    >
                        Message
                    </label>
                    <textarea
                        id="contact-message"
                        name="message"
                        required
                        minLength={10}
                        maxLength={5000}
                        rows={6}
                        placeholder="Tell us how we can help. Include your account email or error details if relevant."
                        className={`${fieldClasses} resize-y`}
                    />
                </div>

                <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-company">Company</label>
                    <input
                        id="contact-company"
                        name="company"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                    />
                </div>
            </div>

            {formState === "error" && errorMessage ? (
                <p
                    role="alert"
                    className="mt-4 rounded-lg border border-accent-border bg-accent-soft px-4 py-3 text-sm text-accent"
                >
                    {errorMessage}
                </p>
            ) : null}

            <div className="mt-6 flex flex-col gap-4 border-t border-border-subtle pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-secondary">
                    Prefer email? Write to{" "}
                    <a
                        href={`mailto:${supportEmail}`}
                        className="font-mono text-primary underline decoration-border-strong underline-offset-2 hover:text-accent"
                    >
                        {supportEmail}
                    </a>
                </p>

                <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    arrow={formState !== "submitting"}
                    disabled={formState === "submitting"}
                >
                    {formState === "submitting" ? (
                        <span className="inline-flex items-center gap-2">
                            <Loader2
                                className="size-4 animate-spin"
                                aria-hidden="true"
                            />
                            Sending...
                        </span>
                    ) : (
                        "Send message"
                    )}
                </Button>
            </div>
        </form>
    );
}
