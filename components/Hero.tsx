import { ArrowRight, ChevronDown, Church, Map } from "lucide-react";
import { translations, Lang } from "@/lib/translations";
import { useCountdown, formatTwoDigits } from "@/hooks/useCountdown";
import { useMemo } from "react";
import { siteConfig } from "@/lib/siteConfig";

interface HeroProps {
    lang: Lang;
    onOpenRSVP: () => void;
}

export default function Hero({ lang, onOpenRSVP }: HeroProps) {
    const t = translations[lang];
    const weddingDate = useMemo(() => new Date(siteConfig.wedding.dateIso), []);
    const countdown = useCountdown(weddingDate);

    const stats = [
        { value: countdown.days, label: t.days },
        { value: countdown.hours, label: t.hours },
        { value: countdown.minutes, label: t.minutes },
        { value: countdown.seconds, label: t.seconds },
    ];

    return (
        <section id="accueil" className="relative flex h-screen w-full flex-col">
            {/* Background Layer */}
            <div className="absolute inset-0 z-0">
                {/* Light Overlay for Readability */}
                <div className="absolute inset-0 bg-[color:var(--brand-royal)]/10 z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20 z-20"></div>
                {/* Hero Image */}
                <img
                    alt="Golden vase texture background"
                    className="h-full w-full object-cover object-center"
                    src="/vase-dore.png"
                />
            </div>

            {/* Hero Content Section */}
            <div className="relative z-30 flex flex-1 flex-col items-center justify-center px-4 py-12 text-center">
                <div className="flex max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-1000 flex-col items-center gap-4 lg:gap-5">
                    {/* Decorative Top Icon */}
                    <Church className="h-7 w-7 text-[color:var(--brand-gold)] opacity-80" />

                    {/* Text Block with Glassmorphism */}
                    <div className="space-y-3 rounded-2xl bg-black/5 backdrop-blur-md px-6 py-6 border border-white/10">
                        <h1 className="font-serif text-4xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                            {t.heroTaglineLine1} <span className="text-[color:var(--brand-gold)]">{t.heroTaglineLine2}</span>
                            <br />
                            <span className="italic">
                                {t.heroTaglineLine3}
                            </span>
                        </h1>
                        <div className="mx-auto max-w-2xl pb-1 pt-3">
                            <p className="text-[color:var(--brand-gold)] text-2xl md:text-3xl font-[family-name:var(--font-script)] leading-[1.6] tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                                &quot;{t.verse.split("(")[0].trim()}&quot;
                            </p>
                            <div className="mt-3 flex items-center justify-center gap-2">
                                <span className="h-px w-6 bg-[color:var(--brand-gold)]/50"></span>
                                <p className="text-[color:var(--brand-gold)] font-bold text-xs tracking-[0.2em] uppercase font-[family-name:var(--font-body)]">
                                    2 Timothée 2:21
                                </p>
                                <span className="h-px w-6 bg-[color:var(--brand-gold)]/50"></span>
                            </div>
                        </div>
                    </div>

                    {/* Countdown Timer */}
                    <div className="mt-3 w-full max-w-2xl">
                        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                            {stats.map((stat, i) => (
                                <div key={stat.label} className="group flex flex-col items-center">
                                    <div className="relative flex h-16 w-14 items-center justify-center overflow-hidden rounded-lg border border-white/20 bg-[color:var(--brand-royal)]/25 backdrop-blur-md transition-all duration-500 hover:border-[color:var(--brand-gold)] hover:shadow-[0_0_15px_rgba(212,160,23,0.4)] md:h-20 md:w-16">
                                        <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-gold"></div>
                                        <span className="font-serif text-2xl font-bold text-white md:text-3xl">
                                            {formatTwoDigits(stat.value)}
                                        </span>
                                    </div>
                                    <div className="mt-2 rounded-full border border-white/20 bg-[color:var(--brand-royal)]/20 px-2 py-0.5 backdrop-blur-md">
                                        <span className="text-white text-[9px] md:text-[10px] font-bold tracking-[0.15em] uppercase font-[family-name:var(--font-body)]">
                                            {stat.label}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* CTA Actions */}
                    <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row">
                        <button
                            onClick={onOpenRSVP}
                            className="group relative overflow-hidden rounded-xl bg-gradient-gold px-8 py-3 font-sans text-xs font-bold uppercase tracking-widest text-[color:var(--brand-royal)] shadow-[0_0_15px_rgba(212,160,23,0.4)] transition-all hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(212,160,23,0.6)]"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                {t.heroCtaRsvp}
                                <ArrowRight className="h-4 w-4" />
                            </span>
                            <div className="absolute inset-0 translate-y-full bg-white/20 transition-transform duration-300 group-hover:translate-y-0"></div>
                        </button>
                        <a
                            href="#infos"
                            className="flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-white/10"
                        >
                            <Map className="h-4 w-4" />
                            {t.heroCtaVenue}
                        </a>
                    </div>
                </div>
            </div>

            {/* Scroll Down Indicator */}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 opacity-60 animate-bounce">
                <span className="text-[9px] uppercase tracking-widest text-white">
                    {t.heroScrollDown}
                </span>
                <ChevronDown className="h-5 w-5 text-white" />
            </div>
        </section>
    );
}
