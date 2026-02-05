
import { Music, Play } from "lucide-react";
import { translations, Lang } from "@/lib/translations";
import { useState, useEffect } from "react";

function classNames(...values: Array<string | false | null | undefined>) {
    return values.filter(Boolean).join(" ");
}

interface StoryProps {
    lang: Lang;
}

export default function Story({ lang }: StoryProps) {
    const t = translations[lang];
    const [isStoryMusicOn, setIsStoryMusicOn] = useState(false);

    useEffect(() => {
        if (!isStoryMusicOn) return;
        // Audio file not available yet
        // const audio = new Audio("/story-music.mp3");
        // audio.loop = true;
        // audio.volume = 0.35;
        // void audio.play();
        // return () => {
        //     audio.pause();
        //     audio.src = "";
        // };
    }, [isStoryMusicOn]);

    return (
        <section id="histoire" className="bg-[color:var(--brand-white)]">
            <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
                <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
                    <div className="max-w-xl">
                        <h2 className="font-serif text-4xl tracking-tight text-[color:var(--brand-royal)]">
                            {t.storyTitle}
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-[color:var(--brand-royal-ink)]/80">
                            {t.storySubtitle}
                        </p>
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <button
                                type="button"
                                className="inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-gold)] px-6 py-3 text-sm font-semibold text-[color:var(--brand-royal-ink)] shadow-sm transition-transform hover:scale-[1.01]"
                                onClick={() => {
                                    const el = document.getElementById("story-video");
                                    if (el instanceof HTMLVideoElement) void el.play();
                                }}
                            >
                                <Play className="h-4 w-4" />
                                {t.storyPlay}
                            </button>

                            <button
                                type="button"
                                className={classNames(
                                    "inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors",
                                    isStoryMusicOn
                                        ? "border-[color:var(--brand-gold)] bg-[color:var(--brand-gold-soft)] text-[color:var(--brand-royal-ink)]"
                                        : "border-[color:var(--brand-gold-soft)] text-[color:var(--brand-royal-ink)] hover:bg-[color:var(--brand-gold-soft)]",
                                )}
                                onClick={() => setIsStoryMusicOn((v) => !v)}
                            >
                                <Music className="h-4 w-4 text-[color:var(--brand-gold)]" />
                                {t.storyMusic}
                            </button>
                        </div>
                    </div>

                    <div className="w-full md:max-w-2xl">
                        <div className="overflow-hidden rounded-3xl border border-[color:var(--brand-gold-soft)] bg-[color:var(--brand-royal-ink)]">
                            <video
                                id="story-video"
                                controls
                                loop
                                playsInline
                                preload="metadata"
                                className="h-[240px] w-full object-cover sm:h-[360px] md:h-[420px]"
                                poster="/story-poster.jpeg"
                                src="/story.mp4"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
