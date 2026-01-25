
import { translations, Lang } from "@/lib/translations";

interface PartnersProps {
    lang: Lang;
}

export default function Partners({ lang }: PartnersProps) {
    const t = translations[lang];

    return (
        <section id="remerciements" className="bg-[color:var(--brand-white)]">
            <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
                <h2 className="font-serif text-4xl tracking-tight text-[color:var(--brand-royal)]">
                    {t.thanksTitle}
                </h2>
                <p className="mt-3 max-w-3xl text-base leading-relaxed text-[color:var(--brand-royal-ink)]/80">
                    {t.thanksSubtitle}
                </p>

                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {t.partners.map((name) => (
                        <div
                            key={name}
                            className="rounded-3xl border border-[color:var(--brand-gold-soft)] bg-white p-6 shadow-sm"
                        >
                            <p className="text-sm font-semibold tracking-wide text-[color:var(--brand-gold)]">
                                {t.partnerLabel}
                            </p>
                            <p className="mt-2 font-serif text-2xl text-[color:var(--brand-royal)]">
                                {name}
                            </p>
                            <p className="mt-2 text-sm text-[color:var(--brand-royal-ink)]/80">
                                {t.partnerHint}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
