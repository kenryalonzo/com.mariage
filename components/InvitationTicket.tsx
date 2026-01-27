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
                ? "30 Août 2026 • 14h00"
                : lang === "de"
                    ? "30. August 2026 • 14:00 Uhr"
                    : "August 30, 2026 • 2:00 PM";
        const guestText = t.ticketGuestLabel;
        const venueText = siteConfig.locations.ceremony.label === "Lieu à confirmer" ? t.ticketVenueTbc : siteConfig.locations.ceremony.label;

        return (
            <div
                ref={ticketRef}
                className="w-[800px] h-[1000px] relative overflow-hidden font-sans"
                style={{ backgroundColor: "#0f172a" }} // Royal Navy Blue Background
            >
                {/* Decorative Gold Frame Border */}
                <div className="absolute inset-4 z-0" style={{ border: "2px solid #d4a017", opacity: 0.3 }} />
                <div className="absolute inset-6 z-0" style={{ border: "1px solid #d4a017", opacity: 0.1 }} />

                {/* Top Ornamental Element (Simple Div) */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-2 bg-[#d4a017]" />

                {/* Content Container */}
                <div className="relative z-10 flex flex-col items-center justify-between h-full p-16">

                    {/* Header Section */}
                    <div className="text-center w-full">
                        <div className="mb-4 text-[#d4a017] tracking-[0.4em] text-sm uppercase font-semibold">
                            {t.ticketSaveTheDate}
                        </div>

                        <h1 className="font-serif text-6xl font-bold mb-4 text-white">
                            {siteConfig.couple.initials}
                        </h1>

                        <div className="h-px w-24 bg-[#d4a017] mx-auto mb-6" />

                        <div className="max-w-md mx-auto">
                            <h2 className="font-serif text-3xl mb-3 text-[#f8fafc]">
                                {t.ticketTaglineLine1}
                            </h2>
                            <p className="text-3xl italic font-[family-name:var(--font-script)] text-[#d4a017]">
                                {t.ticketTaglineLine2}
                            </p>
                        </div>
                    </div>

                    {/* Main Ticket Info Card */}
                    <div className="w-full max-w-lg mt-8" style={{ backgroundColor: "#1e293b", border: "1px solid #d4a017" }}>
                        <div className="p-8 text-center">
                            {/* Guest Name */}
                            <p className="text-xs uppercase tracking-[0.2em] mb-3 text-[#94a3b8]">
                                {guestText}
                            </p>
                            <h3 className="font-serif text-4xl text-white mb-2">
                                {guestName}
                            </h3>
                            {guestCount > 1 && (
                                <p className="text-sm font-semibold text-[#d4a017]">
                                    + {guestCount - 1} {guestText.toLowerCase()}
                                </p>
                            )}

                            {/* Divider */}
                            <div className="my-6 border-t border-[#d4a017] opacity-30" />

                            {/* Date & Location */}
                            <div className="space-y-4">
                                <div className="flex flex-col items-center gap-1">
                                    <span className="text-[#d4a017] uppercase text-xs tracking-wider font-semibold">
                                        {t.ticketDateLabel}
                                    </span>
                                    <span className="text-lg text-[#f1f5f9]">{dateText}</span>
                                </div>
                                <div className="flex flex-col items-center gap-1">
                                    <span className="text-[#d4a017] uppercase text-xs tracking-wider font-semibold">
                                        {t.ticketVenueLabel}
                                    </span>
                                    <span className="text-lg text-[#f1f5f9]">{venueText}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer Section with QR */}
                    <div className="w-full flex flex-col items-center mt-12 gap-8">
                        {/* QR Code Container */}
                        <div className="p-3 bg-white shadow-2xl" style={{ border: "4px solid #d4a017" }}>
                            {qrCodeUrl ? (
                                /* eslint-disable-next-line @next/next/no-img-element */
                                <img src={qrCodeUrl} alt={t.ticketQrAlt} className="w-32 h-32 block" />
                            ) : (
                                <div className="w-32 h-32 bg-gray-200 animate-pulse" />
                            )}
                        </div>

                        {/* Verse */}
                        <div className="text-center">
                            <p className="text-sm italic text-[#94a3b8] mb-1">
                                "Si donc quelqu'un se conserve pur... il sera un vase d'honneur"
                            </p>
                            <p className="text-xs font-bold text-[#d4a017] uppercase tracking-widest">
                                2 Timothée 2:21
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Ornamental Element */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-2 bg-[#d4a017]" />
            </div>
        );
    }
);

InvitationTicket.displayName = "InvitationTicket";

export default InvitationTicket;
