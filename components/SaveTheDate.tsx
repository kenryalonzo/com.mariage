
import { Send } from "lucide-react";
import { translations, Lang } from "@/lib/translations";
import { useCountdown, formatTwoDigits } from "@/hooks/useCountdown";
import { useMemo } from "react";
import { siteConfig } from "@/lib/siteConfig";

interface SaveTheDateProps {
    lang: Lang;
    onOpenRSVP: () => void;
}

export default function SaveTheDate({ lang, onOpenRSVP }: SaveTheDateProps) {
    const t = translations[lang];
    const weddingDate = useMemo(() => new Date(siteConfig.wedding.dateIso), []);
    const countdown = useCountdown(weddingDate);

    return (
        <section id="date" className="bg-white">
            <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
                <div className="grid gap-10 md:grid-cols-2 md:items-center">
                    <div className="relative overflow-hidden rounded-3xl border border-[color:var(--brand-gold-soft)] bg-[url('/couple.jpg')] bg-cover bg-center">
                        <div className="absolute inset-0 bg-gradient-to-tr from-[color:var(--brand-royal)]/70 via-black/0 to-[color:var(--brand-gold)]/25" />
                        <div className="relative h-72 md:h-96" />
                    </div>
                    <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
                        <p className="text-sm font-semibold tracking-[0.25em] text-[color:var(--brand-gold)]">
                            {t.saveTheDateTitle}
                        </p>
                        <h2 className="mt-3 font-serif text-4xl tracking-tight text-[color:var(--brand-royal)]">
                            {t.dateLabel}
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-[color:var(--brand-royal-ink)]/80">
                            {t.countdownLabel} : {formatTwoDigits(countdown.days)}{" "}
                            {t.days.toLowerCase()} · {formatTwoDigits(countdown.hours)}{" "}
                            {t.hours.toLowerCase()} · {formatTwoDigits(countdown.minutes)}{" "}
                            {t.minutes.toLowerCase()}
                        </p>
                        <button
                            onClick={onOpenRSVP}
                            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-royal)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.01]"
                        >
                            <Send className="h-4 w-4" />
                            {t.nav.rsvp}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
