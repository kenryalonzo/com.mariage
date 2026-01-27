"use client";

import { X, Send, Download } from "lucide-react";
import { translations, Lang } from "@/lib/translations";
import { useEffect, useRef, useState } from "react";
import { submitRSVP } from "@/app/actions";
import InvitationTicket from "@/components/InvitationTicket";

// Component for RSVP modal popup
function classNames(...values: Array<string | false | null | undefined>) {
    return values.filter(Boolean).join(" ");
}

interface RSVPModalProps {
    lang: Lang;
    isOpen: boolean;
    onClose: () => void;
}

export default function RSVPModal({ lang, isOpen, onClose }: RSVPModalProps) {
    const t = translations[lang];
    const ticketRef = useRef<{ downloadTicket: () => Promise<void> }>(null);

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
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [isOpen, onClose]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSubmitting) return;

        setErrorMessage(null);
        setIsSubmitting(true);

        const formData = new FormData();
        Object.entries(rsvp).forEach(([key, value]) => {
            formData.append(key, String(value));
        });

        const result = await submitRSVP(formData);

        setIsSubmitting(false);

        if (!result.success) {
            setErrorMessage(t.rsvpErrorGeneric);
            return;
        }

        setRsvpSubmitted(true);
    };

    const handleDownload = async () => {
        if (ticketRef.current) {
            await ticketRef.current.downloadTicket();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-300">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 z-20 rounded-full bg-white/80 p-2 text-[color:var(--brand-royal)] transition-colors hover:bg-white"
                    aria-label={t.rsvpClose}
                >
                    <X className="h-5 w-5" />
                </button>

                <div className="p-6 sm:p-8">
                    {!rsvpSubmitted ? (
                        <>
                            {/* Header */}
                            <div className="mb-6">
                                <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-[color:var(--brand-royal)]">
                                    {t.rsvpTitle}
                                </h2>
                                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[color:var(--brand-royal-ink)]/80">
                                    {t.rsvpSubtitle}
                                </p>
                            </div>

                            {/* Form */}
                            <form onSubmit={handleSubmit} className="grid gap-4">
                                {errorMessage && (
                                    <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                                        {errorMessage}
                                    </div>
                                )}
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
                                        placeholder={t.rsvpNamePlaceholder}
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
                                            <option value="standard">{t.mealStandard}</option>
                                            <option value="vegetarien">{t.mealVegetarian}</option>
                                            <option value="halal">{t.mealHalal}</option>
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
                                        placeholder={t.rsvpAllergiesPlaceholder}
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
                                        rows={3}
                                        className="rounded-xl border border-[color:var(--brand-gold-soft)] bg-white px-4 py-3 text-sm text-[color:var(--brand-ink)] outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-[color:var(--brand-gold)]"
                                        placeholder={t.rsvpMessagePlaceholder}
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
                                    {isSubmitting ? t.rsvpSubmitting : t.confirm}
                                </button>
                            </form>
                        </>
                    ) : (
                        <>
                            {/* Success State */}
                            <div className="text-center py-8">
                                <div className="mb-6">
                                    <div className="mx-auto w-16 h-16 rounded-full bg-[color:var(--brand-gold)] flex items-center justify-center mb-4">
                                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <h3 className="font-serif text-2xl sm:text-3xl text-[color:var(--brand-royal)] mb-2">
                                        {t.rsvpSuccessTitle.replace("{name}", rsvp.fullName)}
                                    </h3>
                                    <p className="text-[color:var(--brand-royal-ink)]/80">
                                        {t.rsvpSuccessMessage}
                                    </p>
                                </div>

                                {rsvp.generateInvite && (
                                    <div className="space-y-4">
                                        <p className="text-sm text-[color:var(--brand-royal-ink)]/80">
                                            {t.inviteSubtitle}
                                        </p>

                                        {/* Hidden ticket for generation - positioned off-screen to allow html2canvas access */}
                                        <div style={{ position: "absolute", left: "-9999px", top: 0 }}>
                                            <InvitationTicket
                                                ref={ticketRef}
                                                guestName={rsvp.fullName}
                                                guestCount={rsvp.guests}
                                                lang={lang}
                                            />
                                        </div>

                                        <button
                                            onClick={handleDownload}
                                            className="inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-royal)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.01]"
                                        >
                                            <Download className="h-4 w-4" />
                                            {t.rsvpDownloadTicket}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
