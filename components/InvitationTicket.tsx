"use client";

// Component for generating the digital invitation ticket
import { forwardRef, useImperativeHandle, useRef, useEffect, useState } from "react";
import { Lang } from "@/lib/translations";
import html2canvas from "html2canvas";
import QRCode from "qrcode";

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
        const ticketRef = useRef<HTMLDivElement>(null);
        const [qrCodeUrl, setQrCodeUrl] = useState("");

        useEffect(() => {
            // Generate QR code with guest information
            const qrData = JSON.stringify({
                name: guestName,
                guests: guestCount,
                event: "Mariage M & J",
                date: "2026-08-30T14:00:00",
                lang,
            });

            QRCode.toDataURL(qrData, {
                width: 200,
                margin: 1,
                color: {
                    dark: "#131C2E", // Royal blue
                    light: "#FFFFFF",
                },
            })
                .then(setQrCodeUrl)
                .catch(console.error);
        }, [guestName, guestCount, lang]);

        useImperativeHandle(ref, () => ({
            downloadTicket: async () => {
                if (!ticketRef.current) return;

                try {
                    const canvas = await html2canvas(ticketRef.current, {
                        scale: 2,
                        backgroundColor: "#FFFFFF",
                        logging: false,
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

        const dateText = lang === "fr" ? "30 Août 2026 • 14h00" : lang === "de" ? "30. August 2026 • 14:00 Uhr" : "August 30, 2026 • 2:00 PM";
        const guestText = lang === "fr" ? "Invité(s)" : lang === "de" ? "Gast/Gäste" : "Guest(s)";

        return (
            <div
                ref={ticketRef}
                className="w-[800px] h-[1000px] bg-white relative overflow-hidden font-sans"
            >
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-0 left-0 w-full h-full" style={{
                        backgroundImage: `radial-gradient(circle at 25% 25%, #d4a017 2px, transparent 2px),
                                        radial-gradient(circle at 75% 75%, #d4a017 2px, transparent 2px)`,
                        backgroundSize: "50px 50px",
                    }} />
                </div>

                {/* Top Border */}
                <div className="absolute top-0 left-0 right-0 h-2" style={{ backgroundColor: "#131C2E" }} />

                {/* Content */}
                <div className="relative z-10 flex flex-col items-center justify-between h-full p-12">
                    {/* Header */}
                    <div className="text-center">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6" style={{ border: "2px solid #d4a017", backgroundColor: "rgba(19, 28, 46, 0.05)" }}>
                            <svg className="w-10 h-10" style={{ color: "#d4a017" }} fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
                            </svg>
                        </div>

                        <h1 className="font-serif text-5xl font-bold mb-2" style={{ color: "#131C2E" }}>
                            M & J
                        </h1>
                        <p className="text-sm font-bold uppercase tracking-[0.3em] mb-8" style={{ color: "#d4a017" }}>
                            Royal Wedding
                        </p>

                        <div className="max-w-md mx-auto mb-8">
                            <h2 className="font-serif text-3xl mb-4" style={{ color: "#131C2E" }}>
                                Un vase d'honneur
                            </h2>
                            <p className="text-2xl italic font-[family-name:var(--font-script)]" style={{ color: "#d4a017" }}>
                                pour ta gloire
                            </p>
                        </div>
                    </div>

                    {/* Guest Info */}
                    <div className="w-full max-w-md">
                        <div className="rounded-3xl p-8" style={{ backgroundColor: "#fafafa", border: "1px solid #e0c870" }}>
                            <div className="text-center mb-6">
                                <p className="text-xs uppercase tracking-[0.2em] mb-2" style={{ color: "#666666" }}>
                                    {guestText}
                                </p>
                                <h3 className="font-serif text-3xl font-bold" style={{ color: "#131C2E" }}>
                                    {guestName}
                                </h3>
                                {guestCount > 1 && (
                                    <p className="text-sm mt-2 font-semibold" style={{ color: "#d4a017" }}>
                                        + {guestCount - 1} {guestText.toLowerCase()}
                                    </p>
                                )}
                            </div>

                            <div className="pt-6 space-y-3" style={{ borderTop: "1px solid #e0c870" }}>
                                <div className="flex items-center gap-3">
                                    <svg className="w-5 h-5" style={{ color: "#d4a017" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <p className="text-sm font-semibold" style={{ color: "#131C2E" }}>
                                        {dateText}
                                    </p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <svg className="w-5 h-5" style={{ color: "#d4a017" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <p className="text-sm" style={{ color: "#333333" }}>
                                        {lang === "fr" ? "Lieu à confirmer" : lang === "de" ? "Ort wird bestätigt" : "Venue TBC"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* QR Code */}
                    <div className="text-center">
                        {qrCodeUrl && (
                            <div className="inline-block p-4 bg-white rounded-2xl" style={{ border: "2px solid #e0c870" }}>
                                <img src={qrCodeUrl} alt="QR Code" className="w-40 h-40" />
                            </div>
                        )}
                        <p className="text-xs mt-4 uppercase tracking-[0.2em]" style={{ color: "#666666" }}>
                            {lang === "fr" ? "Présentez ce code à l'entrée" : lang === "de" ? "Zeigen Sie diesen Code am Eingang" : "Present this code at entrance"}
                        </p>
                    </div>

                    {/* Footer */}
                    <div className="text-center">
                        <p className="text-xs italic" style={{ color: "#999999" }}>
                            "Si donc quelqu'un se conserve pur... il sera un vase d'honneur"
                        </p>
                        <p className="text-xs font-bold mt-1" style={{ color: "#d4a017" }}>
                            2 Timothée 2:21
                        </p>
                    </div>
                </div>

                {/* Bottom Border */}
                <div className="absolute bottom-0 left-0 right-0 h-2" style={{ backgroundColor: "#131C2E" }} />
            </div>
        );
    }
);

InvitationTicket.displayName = "InvitationTicket";

export default InvitationTicket;
