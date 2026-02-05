"use client";

import { Camera, Heart } from "lucide-react";
import { translations, Lang } from "@/lib/translations";
import Image from "next/image";
import { useState } from "react";

interface GalleryProps {
    lang: Lang;
}

export default function Gallery({ lang }: GalleryProps) {
    const t = translations[lang];
    const [selectedImage, setSelectedImage] = useState<number | null>(null);

    const photos = [
        { src: "/photos/1.jpeg", caption: "Le début de notre histoire..." },
        { src: "/photos/2.jpeg", caption: "Chaque moment ensemble..." },
        { src: "/photos/3.jpeg", caption: "Des souvenirs précieux..." },
        { src: "/photos/4.jpeg", caption: "Vers notre grand jour..." },
    ];

    return (
        <section id="galerie" className="relative bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-[#0010b0]/5 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#d4a017]/5 rounded-full blur-3xl" />

            <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 relative z-10">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 rounded-full bg-gradient-to-r from-[#8be92a]/10 to-[#d4a017]/10 border border-[#8be92a]/20">
                        <Camera className="h-5 w-5 text-[#8be92a]" />
                        <span className="text-sm font-bold uppercase tracking-wider text-[#8be92a]">
                            Notre Histoire
                        </span>
                        <Heart className="h-5 w-5 text-[#d4a017]" />
                    </div>

                    <h2 className="font-serif text-5xl md:text-6xl tracking-tight text-[color:var(--brand-royal)] mb-4">
                        {t.galleryTabs.before}
                    </h2>
                    <p className="mt-4 text-lg leading-relaxed text-gray-600 max-w-2xl mx-auto">
                        Découvrez les moments précieux qui nous ont menés jusqu'à ce jour spécial
                    </p>
                </div>

                {/* Storytelling Gallery Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {photos.map((photo, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2"
                            onClick={() => setSelectedImage(index)}
                            style={{
                                animationDelay: `${index * 150}ms`,
                            }}
                        >
                            {/* Image Container */}
                            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                                <Image
                                    src={photo.src}
                                    alt={photo.caption}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                                />

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                {/* Number Badge */}
                                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
                                    <span className="font-bold text-[#8be92a]">{index + 1}</span>
                                </div>
                            </div>

                            {/* Caption Overlay */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                <p className="font-serif text-white text-lg leading-relaxed">
                                    {photo.caption}
                                </p>
                            </div>

                            {/* Decorative Border */}
                            <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#8be92a]/50 rounded-3xl transition-all duration-500" />
                        </div>
                    ))}
                </div>

                {/* Timeline Connector */}
                <div className="relative py-12">
                    <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#8be92a] via-[#d4a017] to-[#8be92a] opacity-20 -translate-x-1/2" />

                    <div className="flex items-center justify-center gap-4">
                        <div className="h-px w-24 bg-gradient-to-r from-transparent via-[#8be92a] to-transparent" />
                        <div className="relative">
                            <Heart className="h-8 w-8 text-[#d4a017] fill-[#d4a017] animate-pulse" />
                            <div className="absolute inset-0 bg-[#d4a017] blur-xl opacity-30 animate-pulse" />
                        </div>
                        <div className="h-px w-24 bg-gradient-to-l from-transparent via-[#8be92a] to-transparent" />
                    </div>
                </div>

                {/* Coming Soon Sections */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
                    {[t.galleryTabs.during, t.galleryTabs.after].map((label, idx) => (
                        <div
                            key={label}
                            className="relative overflow-hidden rounded-3xl border-2 border-dashed border-gray-300 bg-gradient-to-br from-gray-50 to-white p-12 text-center"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-[#8be92a]/5 to-[#d4a017]/5 opacity-50" />
                            <div className="relative z-10">
                                <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                <p className="font-serif text-2xl text-gray-400 mb-2">
                                    {label}
                                </p>
                                <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">
                                    Bientôt disponible
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            {selectedImage !== null && (
                <div
                    className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <div className="relative max-w-5xl w-full">
                        <button
                            className="absolute -top-12 right-0 text-white hover:text-[#8be92a] transition-colors text-4xl font-light"
                            onClick={() => setSelectedImage(null)}
                        >
                            ×
                        </button>
                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                            <Image
                                src={photos[selectedImage].src}
                                alt={photos[selectedImage].caption}
                                fill
                                className="object-contain"
                                sizes="100vw"
                            />
                        </div>
                        <p className="text-white text-center mt-6 font-serif text-xl">
                            {photos[selectedImage].caption}
                        </p>
                    </div>
                </div>
            )}
        </section>
    );
}
