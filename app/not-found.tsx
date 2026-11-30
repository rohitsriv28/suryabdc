import React from "react";
import Link from "next/link";
import { Home, ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-brand-warm-white min-h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-xl w-full bg-white rounded-3xl p-8 sm:p-12 border border-brand-border shadow-md text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-brand-orange-tint text-brand-orange flex items-center justify-center mx-auto">
          <Compass className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-orange block">
            Error 404
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-maroon tracking-tight">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-brand-text-secondary leading-relaxed pt-1">
            The page you are looking for may have been moved, temporarily
            hidden, or does not exist. Let&apos;s get you back on track.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="bg-brand-orange hover:bg-brand-orange-deep text-white font-bold text-sm px-6 py-3 rounded-xl shadow-sm hover:shadow transition-all flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/contact"
            className="bg-brand-warm-white hover:bg-brand-light-gray text-brand-maroon border border-brand-border font-bold text-sm px-6 py-3 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <span>Contact SBDC</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
