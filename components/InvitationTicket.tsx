"use client";

// Component for generating the digital invitation ticket
import { forwardRef, useImperativeHandle, useRef, useEffect, useState } from "react";
import { Lang, translations } from "@/lib/translations";
import html2canvas from "html2canvas";
import QRCode from "qrcode";
import { siteConfig } from "@/lib/siteConfig";

interface InvitationTicketProps {
    guestName: string;
    guestCount: number;
    lang: Lang;
}

export interface InvitationTicketRef {
    downloadTicket: () => Promise<void>;
}

const InvitationTicket = forwardRef<InvitationTicketRef, InvitationTicketProps>(
    ({ guestName, guestCount, lang }, ref) => {
        const t = translations[lang];
        const ticketRef = useRef<HTMLDivElement>(null);
        const [qrCodeUrl, setQrCodeUrl] = useState("");

        useEffect(() => {
            // Generate QR code with guest information
            const qrData = JSON.stringify({
                name: guestName,
                guests: guestCount,
                event: `${siteConfig.wedding.eventName} ${siteConfig.couple.initials}`,
                date: siteConfig.wedding.dateIso,
                lang,
            });

            QRCode.toDataURL(qrData, {
                width: 250,
                margin: 2,
                color: {
                    dark: "#0f172a", // Dark Blue for QR dots
                    light: "#ffffff", // White background
                },
            })
                .then(setQrCodeUrl)
                .catch(console.error);
        }, [guestName, guestCount, lang]);

        useImperativeHandle(ref, () => ({
            downloadTicket: async () => {
                if (!ticketRef.current) return;

                try {
                    // Small delay to ensure rendering is stable and images are loaded
                    await new Promise(resolve => setTimeout(resolve, 500));

                    const canvas = await html2canvas(ticketRef.current, {
                        scale: 2,
                        backgroundColor: "#0f172a", // Main background color
                        logging: false,
                        useCORS: true, // Crucial for loading images (QR code)
                        allowTaint: true,
                    } as any);

                    const link = document.createElement("a");
                    link.download = `invitation-${guestName.replace(/\s+/g, "-")}.png`;
                    link.href = canvas.toDataURL("image/png");
                    link.click();
                } catch (error) {
                    console.error("Error generating ticket:", error);
                }
            },
        }));

        const dateText =
            lang === "fr"
                ? "2 Mai 2026 • 14h00"
                : lang === "de"
                    ? "2. Mai 2026 • 14:00 Uhr"
                    : "May 2, 2026 • 2:00 PM";
        const guestText = t.ticketGuestLabel;
        const venueText = siteConfig.locations.ceremony.label === "Lieu à confirmer" ? t.ticketVenueTbc : siteConfig.locations.ceremony.label;

        return (
            <div
                ref={ticketRef}
                className="w-[800px] h-[1000px] relative overflow-hidden font-sans"
                style={{
                    background: "linear-gradient(135deg, #0a0f1e 0%, #1a2332 50%, #0f1a2e 100%)"
                }}
            >
                {/* Elegant Background Pattern */}
                <div
                    className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage: `radial-gradient(circle at 25% 25%, #0010b0 2px, transparent 2px),
                                         radial-gradient(circle at 75% 75%, #d4a017 2px, transparent 2px)`,
                        backgroundSize: "60px 60px"
                    }}
                />

                {/* Glowing Royal Blue Accent - Top */}
                <div
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-[120px] opacity-20"
                    style={{ background: "#0010b0" }}
                />

                {/* Glowing Gold Accent - Bottom */}
                <div
                    className="absolute bottom-0 right-0 w-80 h-80 rounded-full blur-[100px] opacity-10"
                    style={{ background: "#d4a017" }}
                />

                {/* Premium Border Frame */}
                <div className="absolute inset-6 z-0 rounded-2xl"
                    style={{
                        border: "3px solid transparent",
                        backgroundImage: "linear-gradient(135deg, #0010b0, #d4a017)",
                        backgroundOrigin: "border-box",
                        backgroundClip: "border-box",
                        WebkitMask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
                        WebkitMaskComposite: "xor",
                        maskComposite: "exclude",
                        opacity: 0.4
                    }}
                />
                <div className="absolute inset-10 z-0 rounded-xl"
                    style={{ border: "1px solid #0010b0", opacity: 0.2 }}
                />

                {/* Decorative Corner Elements */}
                <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-[#0010b0] opacity-40 rounded-tl-lg" />
                <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-[#d4a017] opacity-40 rounded-tr-lg" />
                <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-[#d4a017] opacity-40 rounded-bl-lg" />
                <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-[#0010b0] opacity-40 rounded-br-lg" />

                {/* Content Container */}
                <div className="relative z-10 flex flex-col items-center justify-between h-full p-20">

                    {/* Header Section */}
                    <div className="text-center w-full">
                        {/* Save the Date Badge */}
                        <div className="inline-block mb-6 px-8 py-3 rounded-full"
                            style={{
                                background: "linear-gradient(135deg, rgba(0, 16, 176, 0.15), rgba(212, 160, 23, 0.15))",
                                border: "1px solid rgba(0, 16, 176, 0.3)",
                                boxShadow: "0 0 30px rgba(0, 16, 176, 0.2)"
                            }}>
                            <span className="tracking-[0.3em] text-xs uppercase font-bold" style={{ color: "#0010b0" }}>
                                {t.ticketSaveTheDate}
                            </span>
                        </div>

                        {/* Couple Initials with Glow */}
                        <h1 className="font-serif text-7xl font-bold mb-6 text-white relative"
                            style={{
                                textShadow: "0 0 40px rgba(0, 16, 176, 0.3), 0 0 80px rgba(0, 16, 176, 0.1)"
                            }}>
                            {siteConfig.couple.initials}
                        </h1>

                        {/* Elegant Divider */}
                        <div className="flex items-center justify-center gap-3 mb-8">
                            <div className="h-px w-20" style={{ background: "linear-gradient(to right, transparent, #0010b0, transparent)" }} />
                            <div className="w-2 h-2 rounded-full bg-[#d4a017]" />
                            <div className="h-px w-20" style={{ background: "linear-gradient(to right, transparent, #d4a017, transparent)" }} />
                        </div>

                        {/* Tagline */}
                        <div className="max-w-md mx-auto">
                            <h2 className="font-serif text-3xl mb-4 text-white/95 leading-relaxed">
                                {t.ticketTaglineLine1}
                            </h2>
                            <p className="text-4xl italic font-[family-name:var(--font-script)]"
                                style={{
                                    background: "linear-gradient(to right, #0010b0, #d4a017)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text"
                                }}>
                                {t.ticketTaglineLine2}
                            </p>
                        </div>
                    </div>

                    {/* Main Ticket Info Card - Premium Glass Effect */}
                    <div className="w-full max-w-lg mt-10 rounded-2xl overflow-hidden"
                        style={{
                            background: "linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.9))",
                            border: "2px solid transparent",
                            backgroundImage: "linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.9)), linear-gradient(135deg, #0010b0, #d4a017)",
                            backgroundOrigin: "border-box",
                            backgroundClip: "padding-box, border-box",
                            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)"
                        }}>
                        <div className="p-10 text-center">
                            {/* Guest Label */}
                            <div className="inline-block mb-4 px-4 py-1 rounded-full" style={{ backgroundColor: "rgba(0, 16, 176, 0.1)", border: "1px solid rgba(0, 16, 176, 0.3)" }}>
                                <p className="text-xs uppercase tracking-[0.25em] font-bold" style={{ color: "#0010b0" }}>
                                    {guestText}
                                </p>
                            </div>

                            {/* Guest Name */}
                            <h3 className="font-serif text-5xl text-white mb-3 leading-tight"
                                style={{ textShadow: "0 2px 20px rgba(0, 16, 176, 0.2)" }}>
                                {guestName}
                            </h3>
                            {guestCount > 1 && (
                                <p className="text-base font-semibold text-[#d4a017] mb-6">
                                    + {guestCount - 1} {guestText.toLowerCase()}
                                </p>
                            )}

                            {/* Elegant Divider */}
                            <div className="my-8 flex items-center justify-center gap-2">
                                <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, #0010b0, transparent)" }} />
                                <div className="w-1.5 h-1.5 rounded-full bg-[#d4a017]" />
                                <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, #d4a017, transparent)" }} />
                            </div>

                            {/* Date & Location - Enhanced */}
                            <div className="space-y-6">
                                <div className="flex flex-col items-center gap-2 p-4 rounded-xl" style={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}>
                                    <span className="uppercase text-xs tracking-[0.2em] font-bold flex items-center gap-2" style={{ color: "#0010b0" }}>
                                        <span className="w-1 h-1 rounded-full" style={{ backgroundColor: "#0010b0" }} />
                                        {t.ticketDateLabel}
                                        <span className="w-1 h-1 rounded-full" style={{ backgroundColor: "#0010b0" }} />
                                    </span>
                                    <span className="text-xl font-semibold text-white">{dateText}</span>
                                </div>
                                <div className="flex flex-col items-center gap-2 p-4 rounded-xl" style={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}>
                                    <span className="text-[#d4a017] uppercase text-xs tracking-[0.2em] font-bold flex items-center gap-2">
                                        <span className="w-1 h-1 rounded-full bg-[#d4a017]" />
                                        {t.ticketVenueLabel}
                                        <span className="w-1 h-1 rounded-full bg-[#d4a017]" />
                                    </span>
                                    <span className="text-xl font-semibold text-white">{venueText}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer Section with QR */}
                    <div className="w-full flex flex-col items-center mt-10 gap-6">
                        {/* QR Code Container - Premium Style */}
                        <div className="relative">
                            {/* Glow effect behind QR */}
                            <div className="absolute inset-0 blur-xl opacity-20 scale-110" style={{ backgroundColor: "#0010b0" }} />
                            <div className="relative p-4 bg-white rounded-2xl shadow-2xl"
                                style={{
                                    border: "3px solid transparent",
                                    backgroundImage: "linear-gradient(white, white), linear-gradient(135deg, #0010b0, #d4a017)",
                                    backgroundOrigin: "border-box",
                                    backgroundClip: "padding-box, border-box"
                                }}>
                                {qrCodeUrl ? (
                                    /* eslint-disable-next-line @next/next/no-img-element */
                                    <img src={qrCodeUrl} alt={t.ticketQrAlt} className="w-36 h-36 block rounded-lg" />
                                ) : (
                                    <div className="w-36 h-36 bg-gray-200 animate-pulse rounded-lg" />
                                )}
                            </div>
                        </div>

                        {/* Verse - Enhanced Typography */}
                        <div className="text-center max-w-lg px-6 py-4 rounded-xl backdrop-blur-sm" style={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}>
                            <p className="text-sm italic mb-2 leading-relaxed" style={{ color: "rgba(255, 255, 255, 0.7)" }}>
                                "Si donc quelqu'un se conserve pur... il sera un vase d'honneur"
                            </p>
                            <div className="flex items-center justify-center gap-2">
                                <div className="h-px w-8" style={{ background: "linear-gradient(to right, transparent, #d4a017)" }} />
                                <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: "#d4a017" }}>
                                    2 Timothée 2:21
                                </p>
                                <div className="h-px w-8" style={{ background: "linear-gradient(to left, transparent, #d4a017)" }} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
);

InvitationTicket.displayName = "InvitationTicket";

export default InvitationTicket;
