
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

function classNames(...values: Array<string | false | null | undefined>) {
    return values.filter(Boolean).join(" ");
}

export default function ScrollToTop() {
    const [showBackToTop, setShowBackToTop] = useState(false);

    useEffect(() => {
        const onScroll = () => setShowBackToTop(window.scrollY > 600);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className={classNames(
                "fixed bottom-6 right-6 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[color:var(--brand-gold-soft)] bg-white shadow-sm transition-all",
                showBackToTop
                    ? "opacity-100 translate-y-0"
                    : "pointer-events-none opacity-0 translate-y-2",
            )}
            aria-label="Retour en haut"
        >
            <ArrowUp className="h-5 w-5 text-[color:var(--brand-royal)]" />
        </button>
    );
}
