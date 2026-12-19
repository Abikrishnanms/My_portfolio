'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Calendar, ChevronLeft, ChevronRight, Images, MapPin, Maximize2, X } from 'lucide-react';
import type { EventItem } from '@/types/portfolio';

interface EventsSectionProps {
  events: EventItem[];
  isDark: boolean;
}

export function EventsSection({ events, isDark }: EventsSectionProps) {
  const [inlineImageIdx, setInlineImageIdx] = useState(0);
  const [modalEvent, setModalEvent] = useState<EventItem | null>(null);
  const [modalImageIdx, setModalImageIdx] = useState(0);

  useEffect(() => {
    if (!modalEvent) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalEvent(null);
      } else if (e.key === 'ArrowRight') {
        setModalImageIdx((prev) => (prev + 1) % modalEvent.images.length);
      } else if (e.key === 'ArrowLeft') {
        setModalImageIdx((prev) => (prev - 1 + modalEvent.images.length) % modalEvent.images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalEvent]);

  if (!events || events.length === 0) return null;

  const openModal = (event: EventItem, startIndex = 0) => {
    setModalEvent(event);
    setModalImageIdx(startIndex);
  };

  const sectionBorder = isDark ? 'border-slate-800/80' : 'border-slate-200';
  const surfaceCard = isDark
    ? 'bg-slate-900/60 border-slate-800/90'
    : 'bg-white border-slate-200 shadow-sm';

  const singleEvent = events.length === 1 ? events[0] : null;

  return (
    <>
      <section
        id="events"
        className={`relative z-10 max-w-[1200px] mx-auto px-6 py-24 border-b ${sectionBorder}`}
      >
        <div className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs text-blue-500 font-semibold uppercase tracking-widest">
                Conferences &amp; Milestones
              </p>
              <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Events &amp; Highlights
              </h2>
            </div>
            <p className={`text-sm max-w-md ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Research presentations, technical seminars, and key milestones beyond the code.
            </p>
          </div>

          {singleEvent ? (
            /* Rich Showcase Layout for a Single Featured Event */
            <div className={`border rounded-2xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${surfaceCard}`}>
              {/* Interactive Photo Viewer */}
              <div className="lg:col-span-7 space-y-3">
                <div
                  className={`relative aspect-[16/10] w-full rounded-xl overflow-hidden border group ${
                    isDark ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-slate-100'
                  }`}
                >
                  <Image
                    src={singleEvent.images[inlineImageIdx]?.src || singleEvent.images[0].src}
                    alt={singleEvent.images[inlineImageIdx]?.alt || singleEvent.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 660px"
                    className="object-contain transition-transform duration-300"
                  />

                  {singleEvent.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous event photo"
                        onClick={() =>
                          setInlineImageIdx((prev) => (prev - 1 + singleEvent.images.length) % singleEvent.images.length)
                        }
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next event photo"
                        onClick={() => setInlineImageIdx((prev) => (prev + 1) % singleEvent.images.length)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => openModal(singleEvent, inlineImageIdx)}
                    aria-label="Open photo gallery modal"
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-black/70 hover:bg-black/90 text-white transition"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>
                      {inlineImageIdx + 1} / {singleEvent.images.length}
                    </span>
                  </button>
                </div>

                {/* Clickable Thumbnails */}
                {singleEvent.images.length > 1 && (
                  <div className="flex flex-wrap gap-2">
                    {singleEvent.images.map((img, idx) => {
                      const active = idx === inlineImageIdx;
                      return (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setInlineImageIdx(idx)}
                          aria-label={`View photo ${idx + 1}`}
                          className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 transition ${
                            active
                              ? 'border-blue-500 ring-2 ring-blue-500/30'
                              : isDark
                              ? 'border-slate-800 opacity-70 hover:opacity-100'
                              : 'border-slate-200 opacity-75 hover:opacity-100'
                          }`}
                        >
                          <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Event Narrative */}
              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-3">
                  <div className={`inline-flex items-center gap-2 text-xs font-mono ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span>{singleEvent.date}</span>
                  </div>

                  <h3 className={`text-xl md:text-2xl font-bold leading-snug ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {singleEvent.title}
                  </h3>

                  <div className={`flex items-start gap-2 text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-blue-500" />
                    <span>{singleEvent.venue}</span>
                  </div>
                </div>

                <p className={`text-sm md:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {singleEvent.description}
                </p>

                <button
                  type="button"
                  onClick={() => openModal(singleEvent, inlineImageIdx)}
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition"
                >
                  <Images className="w-4 h-4" />
                  <span>View Full Photos ({singleEvent.images.length})</span>
                </button>
              </div>
            </div>
          ) : (
            /* Responsive Multi-Event Grid */
            <div
              className={`grid gap-6 ${
                events.length === 2 || events.length === 4
                  ? 'grid-cols-1 md:grid-cols-2'
                  : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {events.map((event) => (
                <article
                  key={event.id}
                  onClick={() => openModal(event, 0)}
                  className={`group border rounded-2xl overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-200 hover:-translate-y-1 ${
                    isDark
                      ? 'bg-slate-900/60 border-slate-800/90 hover:border-blue-500/50'
                      : 'bg-white border-slate-200 hover:border-blue-400 shadow-sm hover:shadow-md'
                  }`}
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                      <Image
                        src={event.images[0].src}
                        alt={event.images[0].alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 560px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {event.images.length > 1 && (
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-black/75 text-white">
                          <Images className="w-3 h-3" />
                          <span>{event.images.length} photos</span>
                        </span>
                      )}
                    </div>

                    <div className="p-6 space-y-3">
                      <div className={`inline-flex items-center gap-1.5 text-xs font-mono ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{event.date}</span>
                      </div>
                      <h3 className={`text-lg font-bold leading-snug group-hover:text-blue-500 transition ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {event.title}
                      </h3>
                      <p className={`text-xs flex items-start gap-1.5 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-blue-500" />
                        <span>{event.venue}</span>
                      </p>
                      <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        {event.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold transition ${
                        isDark ? 'text-blue-400 group-hover:text-blue-300' : 'text-blue-600 group-hover:text-blue-700'
                      }`}
                    >
                      <Images className="w-3.5 h-3.5" />
                      <span>Open Photo Gallery ({event.images.length})</span>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {modalEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setModalEvent(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border p-5 md:p-7 space-y-5 shadow-2xl ${
              isDark ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <button
              type="button"
              onClick={() => setModalEvent(null)}
              aria-label="Close event gallery"
              className={`absolute top-4 right-4 z-10 p-2 rounded-lg border transition ${
                isDark
                  ? 'border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800'
                  : 'border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1.5 pr-10">
              <div className={`inline-flex items-center gap-1.5 text-xs font-mono ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                <Calendar className="w-3.5 h-3.5" />
                <span>{modalEvent.date}</span>
              </div>
              <h3 id="event-modal-title" className="text-xl md:text-2xl font-extrabold leading-snug">
                {modalEvent.title}
              </h3>
              <p className={`text-xs flex items-start gap-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-blue-500" />
                <span>{modalEvent.venue}</span>
              </p>
            </div>

            {/* Full Photo Viewer */}
            <div className="relative w-full h-[50vh] max-h-[480px] rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
              <Image
                src={modalEvent.images[modalImageIdx]?.src || modalEvent.images[0].src}
                alt={modalEvent.images[modalImageIdx]?.alt || modalEvent.title}
                fill
                sizes="(max-width: 1024px) 100vw, 880px"
                className="object-contain"
              />

              {modalEvent.images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setModalImageIdx((prev) => (prev - 1 + modalEvent.images.length) % modalEvent.images.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/65 hover:bg-black/90 text-white transition"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setModalImageIdx((prev) => (prev + 1) % modalEvent.images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/65 hover:bg-black/90 text-white transition"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {modalEvent.images.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {modalEvent.images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setModalImageIdx(idx)}
                    aria-label={`Select photo ${idx + 1}`}
                    className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 transition ${
                      idx === modalImageIdx
                        ? 'border-blue-500 ring-2 ring-blue-500/30'
                        : isDark
                        ? 'border-slate-800 opacity-65 hover:opacity-100'
                        : 'border-slate-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image src={img.src} alt={img.alt} fill sizes="80px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}

            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {modalEvent.description}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
