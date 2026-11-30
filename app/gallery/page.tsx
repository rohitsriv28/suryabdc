"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, MapPin, Calendar, Eye } from "lucide-react";
import { GALLERY_ALBUMS, GalleryAlbum } from "@/lib/data";
import CtaBannerSection from "@/components/home/CtaBannerSection";
import GalleryCarouselModal from "@/components/ui/GalleryCarouselModal";

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeAlbum, setActiveAlbum] = useState<GalleryAlbum | null>(null);

  const categories = ["All", "Events", "Field Work", "Training"];

  const filteredAlbums =
    selectedCategory === "All"
      ? GALLERY_ALBUMS
      : GALLERY_ALBUMS.filter((album) => album.category === selectedCategory);

  return (
    <div className="bg-brand-warm-white min-h-screen">
      {/* Header */}
      <section className="pt-8 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <nav className="flex items-center gap-2 text-xs font-semibold text-brand-text-muted mb-6">
          <Link href="/" className="hover:text-brand-orange transition-colors">
            Home
          </Link>
          <span>&gt;</span>
          <span className="text-brand-orange-deep">Media &amp; Gallery</span>
        </nav>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-orange-tint text-brand-orange-deep text-xs font-bold uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Visual Evidence of Impact</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-brand-maroon tracking-tight">
            Photo <span className="text-brand-orange">Gallery</span>
          </h1>
          <div className="w-20 h-1 bg-brand-orange rounded-full mt-3 mb-5" />
          <p className="text-lg text-brand-text-secondary leading-relaxed">
            Explore photographs from SBDC&apos;s recent participation in
            national dialogues, field surveys, technical trainings, and
            capacity-building programmes.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 pt-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs sm:text-sm font-bold px-4 py-2 rounded-xl transition-all ${
                selectedCategory === cat
                  ? "bg-brand-orange text-white shadow-sm"
                  : "bg-white text-brand-text-secondary border border-brand-border hover:bg-brand-light-gray"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 4 Venue / Activity Cards Grid */}
      <section className="py-12 bg-white border-y border-brand-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredAlbums.map((album) => (
              <div
                key={album.id}
                onClick={() => setActiveAlbum(album)}
                className="bg-brand-warm-white rounded-3xl overflow-hidden border border-brand-border shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-brand-light-gray">
                  <img
                    src={album.coverImage}
                    alt={album.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-brand-maroon/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                    <span className="bg-brand-orange text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                      <Eye className="w-4 h-4" />
                      View Photos
                    </span>
                  </div>
                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-brand-maroon text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
                    {album.category}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg sm:text-xl font-bold text-brand-maroon mb-2 group-hover:text-brand-orange transition-colors">
                    {album.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-text-secondary leading-relaxed mb-4 flex-grow">
                    {album.caption}
                  </p>

                  <div className="mt-auto pt-3 border-t border-brand-border/60 flex flex-wrap items-center justify-between gap-2 text-xs text-brand-text-muted">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-brand-orange flex-shrink-0" />
                      {album.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-brand-text-muted flex-shrink-0" />
                      {album.date}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Carousel Modal */}
      <GalleryCarouselModal
        album={activeAlbum}
        onClose={() => setActiveAlbum(null)}
      />

      {/* Bottom CTA */}
      <div className="py-20">
        <CtaBannerSection />
      </div>
    </div>
  );
}
