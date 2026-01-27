
import { MapPin, Gift } from "lucide-react";
import { translations, Lang } from "@/lib/translations";
import { siteConfig } from "@/lib/siteConfig";

interface InfoProps {
    lang: Lang;
}

export default function Info({ lang }: InfoProps) {
    const t = translations[lang];

    return (
        <section id="infos" className="bg-[color:var(--brand-white)]">
            <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
                <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
                    {/* Lieu */}
                    <div className="md:w-1/2 space-y-4">
                        <div>
                            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[color:var(--brand-gold)]">
                                {t.locationTitle}
                            </p>
                            <h2 className="mt-2 font-serif text-3xl tracking-tight text-[color:var(--brand-royal)]">
                                {siteConfig.couple.displayName}
                            </h2>
                        </div>
                        <div className="rounded-3xl border border-[color:var(--brand-gold-soft)] bg-white/80 p-5 shadow-sm backdrop-blur">
                            <div className="flex items-start gap-3">
                                <div className="mt-1 rounded-full bg-[color:var(--brand-gold-soft)] p-2">
                                    <MapPin className="h-4 w-4 text-[color:var(--brand-gold)]" />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-royal-ink)]/70">
                                        {t.locationAddressLabel}
                                    </p>
                                    <p className="mt-1 text-sm font-medium text-[color:var(--brand-royal-ink)]">
                                        {siteConfig.locations.ceremony.label}
                                    </p>
                                    <a
                                        href={siteConfig.locations.ceremony.mapsUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-[color:var(--brand-royal)] underline underline-offset-4"
                                    >
                                        {t.locationSeeOnMap}
                                    </a>
                                </div>
                            </div>
                            <div className="mt-4 overflow-hidden rounded-2xl border border-[color:var(--brand-gold-soft)]">
                                <div className="relative h-56 w-full">
                                    <iframe
                                        title="Lieu du mariage"
                                        src={siteConfig.locations.ceremony.embedUrl}
                                        className="absolute inset-0 h-full w-full border-0"
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Cadeaux */}
                    <div className="md:w-1/2 space-y-4">
                        <div>
                            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[color:var(--brand-gold)]">
                                {t.giftsTitle}
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-[color:var(--brand-royal-ink)]/80">
                                {t.giftsSubtitle}
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="rounded-3xl border border-[color:var(--brand-gold-soft)] bg-white/90 p-5 shadow-sm backdrop-blur">
                                <div className="flex items-center justify-between gap-3">
                                    <p className="text-sm font-semibold text-[color:var(--brand-royal)]">
                                        {t.giftsBankTitle}
                                    </p>
                                    <Gift className="h-4 w-4 text-[color:var(--brand-gold)]" />
                                </div>
                                <div className="mt-3 rounded-2xl bg-[color:var(--brand-gold-soft)]/60 px-3 py-2 text-xs">
                                    <p className="font-semibold text-[color:var(--brand-royal-ink)]">
                                        {t.giftsBankIbanLabel}
                                    </p>
                                    <p className="mt-1 break-all font-mono text-[11px] text-[color:var(--brand-royal-ink)]">
                                        {siteConfig.gifts.bankIban}
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-3xl border border-[color:var(--brand-gold-soft)] bg-white/90 p-5 shadow-sm backdrop-blur">
                                <p className="text-sm font-semibold text-[color:var(--brand-royal)]">
                                    {t.giftsPaypalTitle}
                                </p>
                                <div className="mt-3 rounded-2xl bg-[color:var(--brand-gold-soft)]/60 px-3 py-2 text-xs">
                                    <p className="font-semibold text-[color:var(--brand-royal-ink)]">
                                        {t.giftsPaypalEmailLabel}
                                    </p>
                                    <p className="mt-1 break-all font-mono text-[11px] text-[color:var(--brand-royal-ink)]">
                                        {siteConfig.gifts.paypalEmail}
                                    </p>
                                </div>
                            </div>

                            <p className="text-xs leading-relaxed text-[color:var(--brand-royal-ink)]/70">
                                {t.giftsNote}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
