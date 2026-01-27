
import { translations, Lang } from "@/lib/translations";

interface PartnersProps {
    lang: Lang;
}

export default function Partners({ lang }: PartnersProps) {
    const t = translations[lang];

    return (
        <section id="remerciements" className="bg-gradient-to-b from-[color:var(--brand-white)] via-[color:var(--brand-gold-soft)]/20 to-[color:var(--brand-white)]">
            <div className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6">
                <div className="rounded-3xl border border-[color:var(--brand-gold-soft)]/70 bg-white/70 p-6 shadow-sm backdrop-blur">
                    <div className="flex flex-col gap-4">
                        <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[color:var(--brand-gold)]">
                                {t.thanksTitle}
                            </p>
                            <p className="mt-2 text-xs leading-relaxed text-[color:var(--brand-royal-ink)]/80">
                                {t.thanksSubtitle}
                            </p>
                        </div>
                        <div className="mt-2 grid gap-3 sm:grid-cols-2">
                            {t.partners.map((name) => (
                                <div
                                    key={name}
                                    className="flex items-center gap-3 rounded-2xl border border-[color:var(--brand-gold-soft)]/80 bg-white/80 px-3 py-2"
                                >
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[color:var(--brand-gold-soft)] text-[10px] font-semibold text-[color:var(--brand-royal-ink)]">
                                        {t.partnerLabel}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-serif text-[color:var(--brand-royal)]">
                                            {name}
                                        </p>
                                        <p className="text-[11px] text-[color:var(--brand-royal-ink)]/60">
                                            {t.partnerHint}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
