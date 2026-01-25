import { CalendarDays, MapPin, Send } from "lucide-react";
import { translations, Lang } from "@/lib/translations";
import { useCountdown, formatTwoDigits } from "@/hooks/useCountdown";
import { useMemo } from "react";

interface HeroProps {
    lang: Lang;
}

const WEDDING_DATE_ISO = "2026-08-30T14:00:00+01:00";

export default function Hero({ lang }: HeroProps) {
    const t = translations[lang];
    const weddingDate = useMemo(() => new Date(WEDDING_DATE_ISO), []);
    const countdown = useCountdown(weddingDate);

    return (
        <section
            id="accueil"
            className="relative overflow-hidden bg-[color:var(--brand-royal)]"
        >
            <div className="absolute inset-0 bg-[url('/vase-dore.jpg')] bg-cover bg-center opacity-25" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-[color:var(--brand-royal)]" />

            <div className="relative mx-auto flex min-h-[92vh] w-full max-w-6xl flex-col justify-center px-4 py-16 sm:px-6">
                <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-2 duration-700">
                    <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium tracking-wide text-white/90">
                        <CalendarDays className="h-4 w-4 text-[color:var(--brand-gold)]" />
                        {t.dateLabel}
                    </p>
                    <h1 className="font-serif text-4xl leading-tight tracking-tight text-white sm:text-5xl">
                        {t.heroTitle}
                    </h1>
                    <p className="mt-5 max-w-xl font-[var(--font-script)] text-2xl leading-relaxed text-white/90 sm:text-3xl">
                        {t.verse}
                    </p>

                    <div className="mt-10 grid max-w-xl grid-cols-4 gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                        <div className="text-center">
                            <p className="text-3xl font-semibold text-white">
                                {formatTwoDigits(countdown.days)}
                            </p>
                            <p className="mt-1 text-xs text-white/80">{t.days}</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl font-semibold text-white">
                                {formatTwoDigits(countdown.hours)}
                            </p>
                            <p className="mt-1 text-xs text-white/80">{t.hours}</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl font-semibold text-white">
                                {formatTwoDigits(countdown.minutes)}
                            </p>
                            <p className="mt-1 text-xs text-white/80">{t.minutes}</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl font-semibold text-white">
                                {formatTwoDigits(countdown.seconds)}
                            </p>
                            <p className="mt-1 text-xs text-white/80">{t.seconds}</p>
                        </div>
                    </div>

                    <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                        <a
                            href="#rsvp"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--brand-gold)] px-6 py-3 text-sm font-semibold text-[color:var(--brand-royal-ink)] shadow-sm transition-transform hover:scale-[1.01]"
                        >
                            <Send className="h-4 w-4" />
                            {t.confirm}
                        </a>
                        <a
                            href="#infos"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
                        >
                            <MapPin className="h-4 w-4 text-[color:var(--brand-gold)]" />
                            {t.infoTitle}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
