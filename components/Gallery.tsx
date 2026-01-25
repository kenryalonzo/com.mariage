
import { Camera } from "lucide-react";
import { translations, Lang } from "@/lib/translations";

interface GalleryProps {
    lang: Lang;
}

export default function Gallery({ lang }: GalleryProps) {
    const t = translations[lang];

    return (
        <section id="galerie" className="bg-white">
            <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
                <div className="flex items-end justify-between gap-6">
                    <div>
                        <h2 className="font-serif text-4xl tracking-tight text-[color:var(--brand-royal)]">
                            {t.galleryTitle}
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-[color:var(--brand-royal-ink)]/80">
                            {t.uploadHint}
                        </p>
                    </div>
                    <Camera className="hidden h-7 w-7 text-[color:var(--brand-gold)] md:block" />
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-3">
                    {[
                        t.galleryTabs.before,
                        t.galleryTabs.during,
                        t.galleryTabs.after,
                    ].map((label) => (
                        <div
                            key={label}
                            className="overflow-hidden rounded-3xl border border-[color:var(--brand-gold-soft)] bg-white shadow-sm"
                        >
                            <div className="flex items-center justify-between px-6 py-4">
                                <p className="font-serif text-xl text-[color:var(--brand-royal)]">
                                    {label}
                                </p>
                                <span className="text-xs font-semibold tracking-wide text-[color:var(--brand-gold)]">
                                    0
                                </span>
                            </div>
                            <div className="grid grid-cols-2 gap-2 p-2">
                                <div className="aspect-[4/3] rounded-2xl bg-[color:var(--brand-gold-soft)]" />
                                <div className="aspect-[4/3] rounded-2xl bg-[color:var(--brand-gold-soft)]" />
                                <div className="aspect-[4/3] rounded-2xl bg-[color:var(--brand-gold-soft)]" />
                                <div className="aspect-[4/3] rounded-2xl bg-[color:var(--brand-gold-soft)]" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
