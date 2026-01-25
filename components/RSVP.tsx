"use client";

import { CalendarDays, Send } from "lucide-react";
import { translations, Lang } from "@/lib/translations";
import { useState } from "react";
import { submitRSVP } from "@/app/actions";

function classNames(...values: Array<string | false | null | undefined>) {
    return values.filter(Boolean).join(" ");
}

interface RSVPProps {
    lang: Lang;
}

export default function RSVP({ lang }: RSVPProps) {
    const t = translations[lang];

    // We keep local state for controlled inputs if needed for immediate feedback or complex validation,
    // but for a simple form submission, we can also use FormData directly.
    // However, to preserve the exact UI behavior (disabled button until filled, checking checkboxes, etc.),
    // keeping the state is safer for now.

    const [rsvp, setRsvp] = useState({
        fullName: "",
        attending: "yes" as "yes" | "no",
        guests: 1,
        meal: "standard",
        allergies: "",
        message: "",
        generateInvite: true,
    });
    const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData();
        Object.entries(rsvp).forEach(([key, value]) => {
            formData.append(key, String(value));
        });

        await submitRSVP(formData);

        setIsSubmitting(false);
        setRsvpSubmitted(true);

        const el = document.getElementById("rsvp-confirmation");
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <section id="rsvp" className="bg-[color:var(--brand-white)]">
            <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
                <div className="grid gap-10 md:grid-cols-2 md:items-start">
                    <div>
                        <h2 className="font-serif text-4xl tracking-tight text-[color:var(--brand-royal)]">
                            {t.rsvpTitle}
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-[color:var(--brand-royal-ink)]/80">
                            {t.rsvpSubtitle}
                        </p>

                        <div className="mt-8 rounded-3xl border border-[color:var(--brand-gold-soft)] bg-white p-6 shadow-sm">
                            <p className="font-serif text-2xl text-[color:var(--brand-royal)]">
                                {t.inviteTitle}
                            </p>
                            <p className="mt-3 text-sm leading-relaxed text-[color:var(--brand-royal-ink)]/80">
                                {t.inviteSubtitle}
                            </p>

                            <button
                                type="button"
                                disabled={!rsvpSubmitted || !rsvp.generateInvite}
                                className={classNames(
                                    "mt-6 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors",
                                    rsvpSubmitted && rsvp.generateInvite
                                        ? "bg-[color:var(--brand-royal)] text-white hover:bg-[color:var(--brand-royal-ink)]"
                                        : "cursor-not-allowed bg-[color:var(--brand-gold-soft)] text-[color:var(--brand-royal-ink)]/50",
                                )}
                            >
                                <CalendarDays className="h-4 w-4" />
                                Télécharger (bientôt)
                            </button>
                        </div>
                    </div>

                    <form
                        className="rounded-3xl border border-[color:var(--brand-gold-soft)] bg-white p-6 shadow-sm"
                        onSubmit={handleSubmit}
                    >
                        <div className="grid gap-4">
                            <label className="grid gap-2">
                                <span className="text-sm font-semibold text-[color:var(--brand-royal)]">
                                    {t.fullName}
                                </span>
                                <input
                                    value={rsvp.fullName}
                                    onChange={(e) =>
                                        setRsvp((s) => ({ ...s, fullName: e.target.value }))
                                    }
                                    required
                                    className="h-11 rounded-xl border border-[color:var(--brand-gold-soft)] bg-white px-4 text-sm text-[color:var(--brand-ink)] outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-[color:var(--brand-gold)]"
                                    placeholder="Ex. Marie Dupont"
                                />
                            </label>

                            <div className="grid gap-2">
                                <span className="text-sm font-semibold text-[color:var(--brand-royal)]">
                                    {t.attendance}
                                </span>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setRsvp((s) => ({ ...s, attending: "yes" }))}
                                        className={classNames(
                                            "h-11 rounded-xl border text-sm font-semibold transition-colors",
                                            rsvp.attending === "yes"
                                                ? "border-[color:var(--brand-royal)] bg-[color:var(--brand-royal)] text-white"
                                                : "border-[color:var(--brand-gold-soft)] text-[color:var(--brand-royal-ink)] hover:bg-[color:var(--brand-gold-soft)]",
                                        )}
                                    >
                                        {t.yes}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setRsvp((s) => ({ ...s, attending: "no" }))}
                                        className={classNames(
                                            "h-11 rounded-xl border text-sm font-semibold transition-colors",
                                            rsvp.attending === "no"
                                                ? "border-[color:var(--brand-royal)] bg-[color:var(--brand-royal)] text-white"
                                                : "border-[color:var(--brand-gold-soft)] text-[color:var(--brand-royal-ink)] hover:bg-[color:var(--brand-gold-soft)]",
                                        )}
                                    >
                                        {t.no}
                                    </button>
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <label className="grid gap-2">
                                    <span className="text-sm font-semibold text-[color:var(--brand-royal)]">
                                        {t.guestsCount}
                                    </span>
                                    <input
                                        type="number"
                                        min={1}
                                        max={10}
                                        value={rsvp.guests}
                                        onChange={(e) =>
                                            setRsvp((s) => ({
                                                ...s,
                                                guests: Number(e.target.value),
                                            }))
                                        }
                                        className="h-11 rounded-xl border border-[color:var(--brand-gold-soft)] bg-white px-4 text-sm text-[color:var(--brand-ink)] outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-[color:var(--brand-gold)]"
                                    />
                                </label>

                                <label className="grid gap-2">
                                    <span className="text-sm font-semibold text-[color:var(--brand-royal)]">
                                        {t.mealChoice}
                                    </span>
                                    <select
                                        value={rsvp.meal}
                                        onChange={(e) =>
                                            setRsvp((s) => ({ ...s, meal: e.target.value }))
                                        }
                                        className="h-11 rounded-xl border border-[color:var(--brand-gold-soft)] bg-white px-4 text-sm text-[color:var(--brand-ink)] outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-[color:var(--brand-gold)]"
                                    >
                                        <option value="standard">Standard</option>
                                        <option value="vegetarien">Végétarien</option>
                                        <option value="halal">Halal</option>
                                    </select>
                                </label>
                            </div>

                            <label className="grid gap-2">
                                <span className="text-sm font-semibold text-[color:var(--brand-royal)]">
                                    {t.allergies}
                                </span>
                                <input
                                    value={rsvp.allergies}
                                    onChange={(e) =>
                                        setRsvp((s) => ({ ...s, allergies: e.target.value }))
                                    }
                                    className="h-11 rounded-xl border border-[color:var(--brand-gold-soft)] bg-white px-4 text-sm text-[color:var(--brand-ink)] outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-[color:var(--brand-gold)]"
                                    placeholder="Ex. arachides, gluten…"
                                />
                            </label>

                            <label className="grid gap-2">
                                <span className="text-sm font-semibold text-[color:var(--brand-royal)]">
                                    {t.message}
                                </span>
                                <textarea
                                    value={rsvp.message}
                                    onChange={(e) =>
                                        setRsvp((s) => ({ ...s, message: e.target.value }))
                                    }
                                    rows={4}
                                    className="rounded-xl border border-[color:var(--brand-gold-soft)] bg-white px-4 py-3 text-sm text-[color:var(--brand-ink)] outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-[color:var(--brand-gold)]"
                                    placeholder="Un mot doux pour les mariés…"
                                />
                            </label>

                            <label className="flex items-center justify-between gap-4 rounded-2xl border border-[color:var(--brand-gold-soft)] bg-white px-4 py-3">
                                <span className="text-sm font-semibold text-[color:var(--brand-royal)]">
                                    {t.invitationOption}
                                </span>
                                <input
                                    type="checkbox"
                                    checked={rsvp.generateInvite}
                                    onChange={(e) =>
                                        setRsvp((s) => ({
                                            ...s,
                                            generateInvite: e.target.checked,
                                        }))
                                    }
                                    className="h-5 w-5 accent-[color:var(--brand-royal)]"
                                />
                            </label>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={classNames(
                                    "mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[color:var(--brand-gold)] px-6 text-sm font-semibold text-[color:var(--brand-royal-ink)] shadow-sm transition-transform hover:scale-[1.01]",
                                    isSubmitting ? "opacity-50 cursor-wait" : ""
                                )}
                            >
                                <Send className="h-4 w-4" />
                                {isSubmitting ? "Envoi..." : t.confirm}
                            </button>
                        </div>

                        <div
                            id="rsvp-confirmation"
                            className={classNames(
                                "mt-6 rounded-2xl border border-[color:var(--brand-gold-soft)] bg-[color:var(--brand-gold-soft)] p-4 text-sm text-[color:var(--brand-royal-ink)]",
                                rsvpSubmitted ? "block" : "hidden",
                            )}
                        >
                            Merci {rsvp.fullName || "!"} — RSVP enregistré (UI). Prochaine
                            étape : connecter l’envoi + la génération de PDF.
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
