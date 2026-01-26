
import { Gem, Menu } from "lucide-react";
import { translations, Lang } from "@/lib/translations";

function classNames(...values: Array<string | false | null | undefined>) {
    return values.filter(Boolean).join(" ");
}

interface HeaderProps {
    lang: Lang;
    setLang: (lang: Lang) => void;
    onOpenRSVP: () => void;
}

export default function Header({ lang, setLang, onOpenRSVP }: HeaderProps) {
    const t = translations[lang];

    const sections = [
        { id: "accueil", label: t.nav.home },
        { id: "histoire", label: t.nav.story },
        { id: "infos", label: "Venue" }, // Using "Venue" for now to match mock or t.nav.info
        { id: "rsvp", label: t.nav.rsvp },
    ];

    return (
        <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-[color:var(--brand-royal)]/10 backdrop-blur-lg transition-all">
            <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 lg:px-12">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[color:var(--brand-gold)] bg-[color:var(--brand-royal)]/50 text-[color:var(--brand-gold)]">
                        <Gem className="h-4 w-4" />
                    </div>
                    <div className="flex flex-col">
                        <h2 className="font-serif text-lg font-bold leading-none tracking-wider text-white">
                            M & J
                        </h2>
                        <span className="font-sans text-[8px] font-bold uppercase tracking-[0.2em] text-[color:var(--brand-gold)]">
                            Royal Wedding
                        </span>
                    </div>
                </div>

                {/* Desktop Menu */}
                <div className="hidden flex-1 justify-center gap-8 md:flex">
                    {sections.map((s) => (
                        s.id === "rsvp" ? (
                            <button
                                key={s.id}
                                onClick={onOpenRSVP}
                                className="group relative py-2"
                            >
                                <span className="font-sans text-xs font-medium uppercase tracking-widest text-white transition-colors group-hover:text-[color:var(--brand-gold)]">
                                    {s.label}
                                </span>
                                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[color:var(--brand-gold)] transition-all duration-300 group-hover:w-full"></span>
                            </button>
                        ) : (
                            <a key={s.id} href={`#${s.id}`} className="group relative py-2">
                                <span className="font-sans text-xs font-medium uppercase tracking-widest text-white transition-colors group-hover:text-[color:var(--brand-gold)]">
                                    {s.label}
                                </span>
                                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[color:var(--brand-gold)] transition-all duration-300 group-hover:w-full"></span>
                            </a>
                        )
                    ))}
                </div>

                {/* Language / Actions */}
                <div className="flex items-center gap-4">
                    <div className="hidden rounded-full border border-white/10 bg-white/5 p-0.5 sm:flex">
                        <button
                            onClick={() => setLang("en")}
                            className={classNames(
                                "rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors",
                                lang === "en"
                                    ? "bg-[color:var(--brand-gold)] text-[color:var(--brand-royal)] shadow-sm"
                                    : "text-white hover:bg-white/10"
                            )}
                        >
                            EN
                        </button>
                        <button
                            onClick={() => setLang("fr")}
                            className={classNames(
                                "rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors",
                                lang === "fr"
                                    ? "bg-[color:var(--brand-gold)] text-[color:var(--brand-royal)] shadow-sm"
                                    : "text-white hover:bg-white/10"
                            )}
                        >
                            FR
                        </button>
                        <button
                            onClick={() => setLang("de")}
                            className={classNames(
                                "rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors",
                                lang === "de"
                                    ? "bg-[color:var(--brand-gold)] text-[color:var(--brand-royal)] shadow-sm"
                                    : "text-white hover:bg-white/10"
                            )}
                        >
                            DE
                        </button>
                    </div>

                    {/* Mobile Menu Trigger */}
                    <button className="text-white md:hidden">
                        <Menu className="h-6 w-6" />
                    </button>
                </div>
            </div>
        </nav>
    );
}
