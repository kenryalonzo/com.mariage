
import { translations, Lang } from "@/lib/translations";

interface FooterProps {
    lang: Lang;
}

export default function Footer({ lang }: FooterProps) {
    const t = translations[lang];
    return (
        <footer className="bg-[color:var(--brand-white)] border-t border-[color:var(--brand-gold-soft)]">
            <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
                <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                    <p className="text-sm text-[color:var(--brand-royal-ink)]/70">
                        © {new Date().getFullYear()} {t.coupleName}
                    </p>
                    <p className="text-sm text-[color:var(--brand-royal-ink)]/70">
                        {t.siteBy} : à compléter
                    </p>
                </div>
            </div>
        </footer>
    );
}
