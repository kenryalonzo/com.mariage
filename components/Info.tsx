
import { MapPin, Utensils } from "lucide-react";
import { translations, Lang } from "@/lib/translations";

interface InfoProps {
    lang: Lang;
}

export default function Info({ lang }: InfoProps) {
    const t = translations[lang];

    return (
        <section id="infos" className="bg-white">
            <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
                <div className="flex items-end justify-between gap-6">
                    <div>
                        <h2 className="font-serif text-4xl tracking-tight text-[color:var(--brand-royal)]">
                            {t.infoTitle}
                        </h2>
                        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[color:var(--brand-royal-ink)]/80">
                            Adresse, itinéraire, parking, dress code… tout est là pour que
                            votre arrivée soit simple et agréable.
                        </p>
                    </div>
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-2">
                    <div className="rounded-3xl border border-[color:var(--brand-gold-soft)] bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between gap-4">
                            <p className="font-serif text-2xl text-[color:var(--brand-royal)]">
                                {t.ceremony}
                            </p>
                            <MapPin className="h-5 w-5 text-[color:var(--brand-gold)]" />
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-[color:var(--brand-royal-ink)]/80">
                            Lieu à compléter (ex. Église / Salle) · Ville
                        </p>
                        <a
                            href="https://maps.google.com"
                            target="_blank"
                            rel="noreferrer"
                            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--brand-royal)] hover:underline"
                        >
                            <MapPin className="h-4 w-4 text-[color:var(--brand-gold)]" />
                            Ouvrir dans Maps
                        </a>
                        <div className="mt-6 rounded-2xl bg-[color:var(--brand-gold-soft)] p-4 text-sm text-[color:var(--brand-royal-ink)]">
                            {t.parking}
                        </div>
                    </div>

                    <div className="rounded-3xl border border-[color:var(--brand-gold-soft)] bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between gap-4">
                            <p className="font-serif text-2xl text-[color:var(--brand-royal)]">
                                {t.reception}
                            </p>
                            <MapPin className="h-5 w-5 text-[color:var(--brand-gold)]" />
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-[color:var(--brand-royal-ink)]/80">
                            Lieu à compléter (ex. Salle de réception) · Ville
                        </p>
                        <a
                            href="https://maps.google.com"
                            target="_blank"
                            rel="noreferrer"
                            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--brand-royal)] hover:underline"
                        >
                            <MapPin className="h-4 w-4 text-[color:var(--brand-gold)]" />
                            Ouvrir dans Maps
                        </a>

                        <div className="mt-6 rounded-2xl border border-[color:var(--brand-gold-soft)] bg-white p-4">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="text-sm font-semibold text-[color:var(--brand-royal)]">
                                        {t.dressCode}
                                    </p>
                                    <p className="mt-1 text-sm text-[color:var(--brand-royal-ink)]/80">
                                        {t.dressCodeRule}
                                    </p>
                                </div>
                                <Utensils className="h-5 w-5 text-[color:var(--brand-gold)]" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
