
import { Send } from "lucide-react";
import { translations, Lang } from "@/lib/translations";

function classNames(...values: Array<string | false | null | undefined>) {
    return values.filter(Boolean).join(" ");
}

interface HeaderProps {
    lang: Lang;
    setLang: (lang: Lang) => void;
}

export default function Header({ lang, setLang }: HeaderProps) {
    const t = translations[lang];

    const sections = [
        { id: "accueil", label: t.nav.home },
        { id: "date", label: t.nav.saveTheDate },
        { id: "histoire", label: t.nav.story },
        { id: "infos", label: t.nav.info },
        { id: "rsvp", label: t.nav.rsvp },
        { id: "galerie", label: t.nav.gallery },
        { id: "remerciements", label: t.nav.thanks },
    ];

    return (
        <header className="fixed top-0 z-50 w-full border-b border-[color:var(--brand-gold-soft)] bg-white/80 backdrop-blur">
            <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
                <a
                    href="#accueil"
                    className="flex items-baseline gap-2 font-serif text-lg tracking-tight text-[color:var(--brand-royal)]"
                >
                    <span className="text-[color:var(--brand-gold)]">✦</span>
                    <span>{t.coupleName}</span>
                </a>

                <nav className="hidden items-center gap-5 text-sm text-[color:var(--brand-royal-ink)] md:flex">
                    {sections.map((s) => (
                        <a
                            key={s.id}
                            href={`#${s.id}`}
                            className="transition-colors hover:text-[color:var(--brand-royal)]"
                        >
                            {s.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <div className="flex items-center rounded-full border border-[color:var(--brand-gold-soft)] bg-white px-1 py-1">
                        <button
                            type="button"
                            onClick={() => setLang("fr")}
                            className={classNames(
                                "rounded-full px-3 py-1 text-sm transition-colors",
                                lang === "fr"
                                    ? "bg-[color:var(--brand-royal)] text-white"
                                    : "text-[color:var(--brand-royal-ink)] hover:bg-[color:var(--brand-gold-soft)]",
                            )}
                            aria-label="Français"
                        >
                            🇫🇷
                        </button>
                        <button
                            type="button"
                            onClick={() => setLang("en")}
                            className={classNames(
                                "rounded-full px-3 py-1 text-sm transition-colors",
                                lang === "en"
                                    ? "bg-[color:var(--brand-royal)] text-white"
                                    : "text-[color:var(--brand-royal-ink)] hover:bg-[color:var(--brand-gold-soft)]",
                            )}
                            aria-label="English"
                        >
                            🇬🇧
                        </button>
                    </div>

                    <a
                        href="#rsvp"
                        className="hidden items-center gap-2 rounded-full bg-[color:var(--brand-royal)] px-4 py-2 text-sm font-medium text-white shadow-sm transition-transform hover:scale-[1.01] md:flex"
                    >
                        <Send className="h-4 w-4" />
                        {t.nav.rsvp}
                    </a>
                </div>
            </div>
        </header>
    );
}
