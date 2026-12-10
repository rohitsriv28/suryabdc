"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye } from "lucide-react";
import { GALLERY_ALBUMS, GalleryAlbum } from "@/lib/data";
import GalleryCarouselModal from "@/components/ui/GalleryCarouselModal";

export default function GalleryPreviewSection() {
  const [activeAlbum, setActiveAlbum] = useState<GalleryAlbum | null>(null);

  return (
    <section className="py-20 bg-brand-light-gray/40 border-t border-brand-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-orange block mb-2">
              GLIMPSES OF OUR WORK
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-maroon tracking-tight">
              Moments That Inspire Us
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-orange hover:text-brand-orange-deep group transition-colors flex-shrink-0"
          >
            <span>View Full Gallery</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 4-activity responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GALLERY_ALBUMS.slice(0, 4).map((album) => (
            <div
              key={album.id}
              onClick={() => setActiveAlbum(album)}
              className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-sm hover:shadow-lg cursor-pointer group bg-brand-border"
            >
              <img
                src={album.coverImage}
                alt={album.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-maroon/90 via-brand-maroon/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end">
                <span className="text-[10px] font-bold text-brand-orange-300 uppercase">
                  {album.category} • {album.date}
                </span>
                <p className="text-xs sm:text-sm font-bold text-white line-clamp-2 mt-0.5">
                  {album.title}
                </p>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-brand-orange w-fit px-3 py-1 rounded-full mt-2 shadow">
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Photos</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Carousel Modal */}
      <GalleryCarouselModal
        album={activeAlbum}
        onClose={() => setActiveAlbum(null)}
      />
    </section>
  );
}
