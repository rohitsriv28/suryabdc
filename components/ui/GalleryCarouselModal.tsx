"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, X, Images } from "lucide-react";
import { GalleryAlbum } from "@/lib/data";

interface GalleryCarouselModalProps {
  album: GalleryAlbum | null;
  onClose: () => void;
}

export default function GalleryCarouselModal({
  album,
  onClose,
}: GalleryCarouselModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const total = album?.photos.length ?? 0;

  const goNext = useCallback(() => {
    if (total === 0) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total === 0) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    setCurrentIndex(0);
  }, [album]);

  useEffect(() => {
    if (!album) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [album, onClose, goNext, goPrev]);

  if (!album || total === 0) return null;

  const currentPhoto = album.photos[currentIndex] || album.photos[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white hover:text-brand-orange p-2 z-50 bg-black/60 rounded-full transition-colors"
        aria-label="Close gallery"
      >
        <X className="w-6 h-6 sm:w-7 sm:h-7" />
      </button>

      <div
        className="w-full max-w-4xl max-h-[92vh] bg-neutral-900 rounded-2xl overflow-hidden shadow-2xl flex flex-col border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image Stage with Prev/Next Controls */}
        <div className="relative h-[52vh] sm:h-[62vh] bg-black flex items-center justify-center overflow-hidden select-none">
          <img
            src={currentPhoto.imageUrl}
            alt={currentPhoto.title}
            className="max-w-full max-h-full object-contain"
          />

          {/* Photo Counter Pill */}
          <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-xs text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 border border-white/10">
            <Images className="w-3.5 h-3.5 text-brand-orange" />
            <span>
              {currentIndex + 1} / {total}
            </span>
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/60 hover:bg-brand-orange text-white flex items-center justify-center transition-colors border border-white/15"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/60 hover:bg-brand-orange text-white flex items-center justify-center transition-colors border border-white/15"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
        </div>

        {/* Image Title & Description + Thumbnail Strip */}
        <div className="p-4 sm:p-6 bg-neutral-900 text-white space-y-3 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="bg-brand-orange text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
              {album.category}
            </span>
            <span className="text-xs text-neutral-400">
              {album.location} • {album.date}
            </span>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              {currentPhoto.title}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed mt-1">
              {currentPhoto.description}
            </p>
          </div>

          {/* Thumbnail Strip */}
          {total > 1 && (
            <div className="flex items-center gap-2 pt-2 overflow-x-auto pb-1">
              {album.photos.map((photo, idx) => (
                <button
                  key={photo.imageUrl + idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`View ${photo.title}`}
                  className={`relative w-14 h-10 sm:w-16 sm:h-11 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${
                    idx === currentIndex
                      ? "border-brand-orange scale-105 opacity-100"
                      : "border-transparent opacity-55 hover:opacity-90"
                  }`}
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
