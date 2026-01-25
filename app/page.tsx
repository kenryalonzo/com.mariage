"use client";

import {
  ArrowUp,
  CalendarDays,
  Camera,
  MapPin,
  Music,
  Play,
  Send,
  Utensils,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type Lang = "fr" | "en";

const WEDDING_DATE_ISO = "2026-08-30T14:00:00+01:00";

function formatTwoDigits(value: number) {
  return String(value).padStart(2, "0");
}

function useCountdown(targetDate: Date) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const diffMs = Math.max(0, targetDate.getTime() - now);
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, done: diffMs === 0 };
}

function classNames(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("fr");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isStoryMusicOn, setIsStoryMusicOn] = useState(false);

  const weddingDate = useMemo(() => new Date(WEDDING_DATE_ISO), []);
  const countdown = useCountdown(weddingDate);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isStoryMusicOn) return;
    const audio = new Audio("/story-music.mp3");
    audio.loop = true;
    audio.volume = 0.35;
    void audio.play();
    return () => {
      audio.pause();
      audio.src = "";
    };
  }, [isStoryMusicOn]);

  const t = useMemo(() => {
    const base = {
      coupleName: "Nom & Nom",
      heroTitle: "Un vase d’honneur pour ta gloire",
      verse:
        "Si donc quelqu’un se conserve pur, en s’abstenant de ces choses, il sera un vase d’honneur, sanctifié, utile à son maître, propre à toute bonne œuvre. (2 Timothée 2:21)",
      nav: {
        home: "Accueil",
        saveTheDate: "Save the date",
        story: "Notre histoire",
        info: "Infos pratiques",
        rsvp: "RSVP",
        gallery: "Galerie",
        thanks: "Remerciements",
      },
      countdownLabel: "Compte à rebours",
      days: "Jours",
      hours: "Heures",
      minutes: "Minutes",
      seconds: "Secondes",
      saveTheDateTitle: "SAVE THE DATE",
      dateLabel: "30 Août 2026",
      storyTitle: "Our Story",
      storySubtitle:
        "Une vidéo immersive pour revivre les moments qui nous ont menés jusqu’ici.",
      storyPlay: "Lancer la vidéo",
      storyMusic: "Musique douce",
      infoTitle: "Infos pratiques",
      ceremony: "Cérémonie",
      reception: "Réception",
      parking: "Place pour tous les véhicules",
      dressCode: "Dress code",
      dressCodeRule: "Descend, pas d’extravagance",
      rsvpTitle: "RSVP",
      rsvpSubtitle:
        "Merci de confirmer votre présence afin que nous vous accueillions dans les meilleures conditions.",
      fullName: "Nom complet",
      attendance: "Présence",
      yes: "Oui",
      no: "Non",
      guestsCount: "Nombre de personnes",
      mealChoice: "Choix de repas",
      allergies: "Allergies / restrictions",
      message: "Message aux mariés",
      invitationOption: "Générer invitation numérique personnalisée",
      confirm: "Confirmer ma présence",
      inviteTitle: "Billet d’invitation numérique",
      inviteSubtitle:
        "Après RSVP, vous pourrez télécharger une invitation (design bleu/or/blanc + QR Code).",
      galleryTitle: "Galerie Photos & Vidéos",
      galleryTabs: {
        before: "Avant",
        during: "Pendant",
        after: "Après",
      },
      uploadHint:
        "Upload invité via QR Code (à connecter au stockage plus tard).",
      thanksTitle: "Partenaires / Remerciements",
      thanksSubtitle:
        "Un immense merci à celles et ceux qui rendent ce jour possible.",
      siteBy: "Concepteur du site web",
    };

    if (lang === "fr") return base;

    return {
      ...base,
      heroTitle: "A vessel of honor for Your glory",
      verse:
        "So if anyone purifies himself from these things, he will be a vessel for honor, sanctified, useful to the Master, prepared for every good work. (2 Timothy 2:21)",
      nav: {
        home: "Home",
        saveTheDate: "Save the date",
        story: "Our story",
        info: "Practical info",
        rsvp: "RSVP",
        gallery: "Gallery",
        thanks: "Thanks",
      },
      countdownLabel: "Countdown",
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
      storySubtitle: "An immersive video telling our story.",
      storyPlay: "Play video",
      storyMusic: "Soft music",
      infoTitle: "Practical Info",
      parking: "Parking available for all vehicles",
      dressCodeRule: "Simple, no extravagance",
      rsvpSubtitle:
        "Please confirm your attendance so we can welcome you properly.",
      invitationOption: "Generate a personalized digital invitation",
      inviteTitle: "Digital invitation ticket",
      inviteSubtitle:
        "After RSVP, you’ll be able to download a blue/gold/white invite with a QR code.",
      uploadHint: "Guest upload via QR code (to be connected later).",
      thanksSubtitle: "Thank you to everyone making this day possible.",
      siteBy: "Website designer",
    };
  }, [lang]);

  const sections = useMemo(
    () => [
      { id: "accueil", label: t.nav.home },
      { id: "date", label: t.nav.saveTheDate },
      { id: "histoire", label: t.nav.story },
      { id: "infos", label: t.nav.info },
      { id: "rsvp", label: t.nav.rsvp },
      { id: "galerie", label: t.nav.gallery },
      { id: "remerciements", label: t.nav.thanks },
    ],
    [t.nav],
  );

  const [rsvp, setRsvp] = useState({
    fullName: "",
    attending: "yes" as "yes" | "no",
    guests: 1,
    meal: "standard",
    allergies: "",
    message: "",
    generateInvite: true,
  });
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-[color:var(--brand-white)] text-[color:var(--brand-ink)]">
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

      <main className="pt-16">
        <section
          id="accueil"
          className="relative overflow-hidden bg-[color:var(--brand-royal)]"
        >
          <div className="absolute inset-0 bg-[url('/vase-dore.jpg')] bg-cover bg-center opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-[color:var(--brand-royal)]" />

          <div className="relative mx-auto flex min-h-[92vh] w-full max-w-6xl flex-col justify-center px-4 py-16 sm:px-6">
            <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-2 duration-700">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium tracking-wide text-white/90">
                <CalendarDays className="h-4 w-4 text-[color:var(--brand-gold)]" />
                {t.dateLabel}
              </p>
              <h1 className="font-serif text-4xl leading-tight tracking-tight text-white sm:text-5xl">
                {t.heroTitle}
              </h1>
              <p className="mt-5 max-w-xl font-[var(--font-script)] text-2xl leading-relaxed text-white/90 sm:text-3xl">
                {t.verse}
              </p>

              <div className="mt-10 grid max-w-xl grid-cols-4 gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <div className="text-center">
                  <p className="text-3xl font-semibold text-white">
                    {formatTwoDigits(countdown.days)}
                  </p>
                  <p className="mt-1 text-xs text-white/80">{t.days}</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-semibold text-white">
                    {formatTwoDigits(countdown.hours)}
                  </p>
                  <p className="mt-1 text-xs text-white/80">{t.hours}</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-semibold text-white">
                    {formatTwoDigits(countdown.minutes)}
                  </p>
                  <p className="mt-1 text-xs text-white/80">{t.minutes}</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-semibold text-white">
                    {formatTwoDigits(countdown.seconds)}
                  </p>
                  <p className="mt-1 text-xs text-white/80">{t.seconds}</p>
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#rsvp"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--brand-gold)] px-6 py-3 text-sm font-semibold text-[color:var(--brand-royal-ink)] shadow-sm transition-transform hover:scale-[1.01]"
                >
                  <Send className="h-4 w-4" />
                  {t.confirm}
                </a>
                <a
                  href="#infos"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
                >
                  <MapPin className="h-4 w-4 text-[color:var(--brand-gold)]" />
                  {t.infoTitle}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="date" className="bg-white">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
            <div className="grid gap-10 md:grid-cols-2 md:items-center">
              <div className="relative overflow-hidden rounded-3xl border border-[color:var(--brand-gold-soft)] bg-[url('/couple.jpg')] bg-cover bg-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-[color:var(--brand-royal)]/70 via-black/0 to-[color:var(--brand-gold)]/25" />
                <div className="relative h-72 md:h-96" />
              </div>
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
                <p className="text-sm font-semibold tracking-[0.25em] text-[color:var(--brand-gold)]">
                  {t.saveTheDateTitle}
                </p>
                <h2 className="mt-3 font-serif text-4xl tracking-tight text-[color:var(--brand-royal)]">
                  {t.dateLabel}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[color:var(--brand-royal-ink)]/80">
                  {t.countdownLabel} : {formatTwoDigits(countdown.days)}{" "}
                  {t.days.toLowerCase()} · {formatTwoDigits(countdown.hours)}{" "}
                  {t.hours.toLowerCase()} · {formatTwoDigits(countdown.minutes)}{" "}
                  {t.minutes.toLowerCase()}
                </p>
                <a
                  href="#rsvp"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-royal)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.01]"
                >
                  <Send className="h-4 w-4" />
                  {t.nav.rsvp}
                </a>
              </div>
            </div>
          </div>
        </section>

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
                    playsInline
                    preload="metadata"
                    className="h-[240px] w-full object-cover sm:h-[360px] md:h-[420px]"
                    poster="/story-poster.jpg"
                    src="/story.mp4"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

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

        <section id="rsvp" className="bg-[color:var(--brand-white)]">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
            <div className="grid gap-10 md:grid-cols-2 md:items-start">
              <div>
                <h2 className="font-serif text-4xl tracking-tight text-[color:var(--brand-royal)]">
                  {t.rsvpTitle}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[color:var(--brand-royal-ink)]/80">
                  {t.rsvpSubtitle}
                </p>

                <div className="mt-8 rounded-3xl border border-[color:var(--brand-gold-soft)] bg-white p-6 shadow-sm">
                  <p className="font-serif text-2xl text-[color:var(--brand-royal)]">
                    {t.inviteTitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[color:var(--brand-royal-ink)]/80">
                    {t.inviteSubtitle}
                  </p>

                  <button
                    type="button"
                    disabled={!rsvpSubmitted || !rsvp.generateInvite}
                    className={classNames(
                      "mt-6 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors",
                      rsvpSubmitted && rsvp.generateInvite
                        ? "bg-[color:var(--brand-royal)] text-white hover:bg-[color:var(--brand-royal-ink)]"
                        : "cursor-not-allowed bg-[color:var(--brand-gold-soft)] text-[color:var(--brand-royal-ink)]/50",
                    )}
                  >
                    <CalendarDays className="h-4 w-4" />
                    Télécharger (bientôt)
                  </button>
                </div>
              </div>

              <form
                className="rounded-3xl border border-[color:var(--brand-gold-soft)] bg-white p-6 shadow-sm"
                onSubmit={(e) => {
                  e.preventDefault();
                  setRsvpSubmitted(true);
                  const el = document.getElementById("rsvp-confirmation");
                  el?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                <div className="grid gap-4">
                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-[color:var(--brand-royal)]">
                      {t.fullName}
                    </span>
                    <input
                      value={rsvp.fullName}
                      onChange={(e) =>
                        setRsvp((s) => ({ ...s, fullName: e.target.value }))
                      }
                      required
                      className="h-11 rounded-xl border border-[color:var(--brand-gold-soft)] bg-white px-4 text-sm text-[color:var(--brand-ink)] outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-[color:var(--brand-gold)]"
                      placeholder="Ex. Marie Dupont"
                    />
                  </label>

                  <div className="grid gap-2">
                    <span className="text-sm font-semibold text-[color:var(--brand-royal)]">
                      {t.attendance}
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setRsvp((s) => ({ ...s, attending: "yes" }))
                        }
                        className={classNames(
                          "h-11 rounded-xl border text-sm font-semibold transition-colors",
                          rsvp.attending === "yes"
                            ? "border-[color:var(--brand-royal)] bg-[color:var(--brand-royal)] text-white"
                            : "border-[color:var(--brand-gold-soft)] text-[color:var(--brand-royal-ink)] hover:bg-[color:var(--brand-gold-soft)]",
                        )}
                      >
                        {t.yes}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setRsvp((s) => ({ ...s, attending: "no" }))
                        }
                        className={classNames(
                          "h-11 rounded-xl border text-sm font-semibold transition-colors",
                          rsvp.attending === "no"
                            ? "border-[color:var(--brand-royal)] bg-[color:var(--brand-royal)] text-white"
                            : "border-[color:var(--brand-gold-soft)] text-[color:var(--brand-royal-ink)] hover:bg-[color:var(--brand-gold-soft)]",
                        )}
                      >
                        {t.no}
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-2">
                      <span className="text-sm font-semibold text-[color:var(--brand-royal)]">
                        {t.guestsCount}
                      </span>
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={rsvp.guests}
                        onChange={(e) =>
                          setRsvp((s) => ({
                            ...s,
                            guests: Number(e.target.value),
                          }))
                        }
                        className="h-11 rounded-xl border border-[color:var(--brand-gold-soft)] bg-white px-4 text-sm text-[color:var(--brand-ink)] outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-[color:var(--brand-gold)]"
                      />
                    </label>

                    <label className="grid gap-2">
                      <span className="text-sm font-semibold text-[color:var(--brand-royal)]">
                        {t.mealChoice}
                      </span>
                      <select
                        value={rsvp.meal}
                        onChange={(e) =>
                          setRsvp((s) => ({ ...s, meal: e.target.value }))
                        }
                        className="h-11 rounded-xl border border-[color:var(--brand-gold-soft)] bg-white px-4 text-sm text-[color:var(--brand-ink)] outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-[color:var(--brand-gold)]"
                      >
                        <option value="standard">Standard</option>
                        <option value="vegetarien">Végétarien</option>
                        <option value="halal">Halal</option>
                      </select>
                    </label>
                  </div>

                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-[color:var(--brand-royal)]">
                      {t.allergies}
                    </span>
                    <input
                      value={rsvp.allergies}
                      onChange={(e) =>
                        setRsvp((s) => ({ ...s, allergies: e.target.value }))
                      }
                      className="h-11 rounded-xl border border-[color:var(--brand-gold-soft)] bg-white px-4 text-sm text-[color:var(--brand-ink)] outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-[color:var(--brand-gold)]"
                      placeholder="Ex. arachides, gluten…"
                    />
                  </label>

                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-[color:var(--brand-royal)]">
                      {t.message}
                    </span>
                    <textarea
                      value={rsvp.message}
                      onChange={(e) =>
                        setRsvp((s) => ({ ...s, message: e.target.value }))
                      }
                      rows={4}
                      className="rounded-xl border border-[color:var(--brand-gold-soft)] bg-white px-4 py-3 text-sm text-[color:var(--brand-ink)] outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-[color:var(--brand-gold)]"
                      placeholder="Un mot doux pour les mariés…"
                    />
                  </label>

                  <label className="flex items-center justify-between gap-4 rounded-2xl border border-[color:var(--brand-gold-soft)] bg-white px-4 py-3">
                    <span className="text-sm font-semibold text-[color:var(--brand-royal)]">
                      {t.invitationOption}
                    </span>
                    <input
                      type="checkbox"
                      checked={rsvp.generateInvite}
                      onChange={(e) =>
                        setRsvp((s) => ({
                          ...s,
                          generateInvite: e.target.checked,
                        }))
                      }
                      className="h-5 w-5 accent-[color:var(--brand-royal)]"
                    />
                  </label>

                  <button
                    type="submit"
                    className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[color:var(--brand-gold)] px-6 text-sm font-semibold text-[color:var(--brand-royal-ink)] shadow-sm transition-transform hover:scale-[1.01]"
                  >
                    <Send className="h-4 w-4" />
                    {t.confirm}
                  </button>
                </div>

                <div
                  id="rsvp-confirmation"
                  className={classNames(
                    "mt-6 rounded-2xl border border-[color:var(--brand-gold-soft)] bg-[color:var(--brand-gold-soft)] p-4 text-sm text-[color:var(--brand-royal-ink)]",
                    rsvpSubmitted ? "block" : "hidden",
                  )}
                >
                  Merci {rsvp.fullName || "!"} — RSVP enregistré (UI). Prochaine
                  étape : connecter l’envoi + la génération de PDF.
                </div>
              </form>
            </div>
          </div>
        </section>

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
              {[t.galleryTabs.before, t.galleryTabs.during, t.galleryTabs.after].map(
                (label) => (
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
                ),
              )}
            </div>
          </div>
        </section>

        <section id="remerciements" className="bg-[color:var(--brand-white)]">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
            <h2 className="font-serif text-4xl tracking-tight text-[color:var(--brand-royal)]">
              {t.thanksTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[color:var(--brand-royal-ink)]/80">
              {t.thanksSubtitle}
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {["Lieu", "Traiteur", "Photo/Vidéo", "Déco", "Musique", "Autre"].map(
                (name) => (
                  <div
                    key={name}
                    className="rounded-3xl border border-[color:var(--brand-gold-soft)] bg-white p-6 shadow-sm"
                  >
                    <p className="text-sm font-semibold tracking-wide text-[color:var(--brand-gold)]">
                      Partenaire
                    </p>
                    <p className="mt-2 font-serif text-2xl text-[color:var(--brand-royal)]">
                      {name}
                    </p>
                    <p className="mt-2 text-sm text-[color:var(--brand-royal-ink)]/80">
                      À compléter
                    </p>
                  </div>
                ),
              )}
            </div>

            <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[color:var(--brand-gold-soft)] pt-8 md:flex-row md:items-center">
              <p className="text-sm text-[color:var(--brand-royal-ink)]/70">
                © {new Date().getFullYear()} {t.coupleName}
              </p>
              <p className="text-sm text-[color:var(--brand-royal-ink)]/70">
                {t.siteBy} : à compléter
              </p>
            </div>
          </div>
        </section>
      </main>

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
    </div>
  );
}
