import { useState } from 'react';
import { Play, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_ASSETS, FOUNDER_VIDEO } from '../data/siteContent';

function isEmbedUrl(url: string): boolean {
  return /youtube\.com|youtu\.be|vimeo\.com/i.test(url);
}

export function FounderSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);

  const hasVideo = Boolean(FOUNDER_VIDEO.videoUrl);

  const handlePlayClick = () => {
    if (hasVideo) {
      setIsPlaying(true);
    } else {
      setNoteOpen(true);
    }
  };

  return (
    <section
      id="founder-story"
      className="bg-white py-20 md:py-28 border-b border-border-grey"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Editorial Intro Copy */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12"
        >
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.2em] text-warm-gold font-medium">
              {FOUNDER_VIDEO.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] font-medium text-evergreen">
              {FOUNDER_VIDEO.heading}
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="max-w-xl text-base md:text-[17px] leading-[1.7] text-charcoal/85">
              {FOUNDER_VIDEO.supportingCopy}
            </p>
          </div>
        </motion.div>

        {/* Prominent 16:9 Editorial Video Frame */}
        <motion.figure
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="w-full"
        >
          <div className="relative aspect-video w-full overflow-hidden border border-border-grey bg-deep-green">
            {hasVideo && isPlaying && FOUNDER_VIDEO.videoUrl ? (
              isEmbedUrl(FOUNDER_VIDEO.videoUrl) ? (
                <iframe
                  src={FOUNDER_VIDEO.videoUrl}
                  title="Founder introduction — Source&Stock"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <video
                  src={FOUNDER_VIDEO.videoUrl}
                  poster={FOUNDER_VIDEO.posterUrl ?? undefined}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-cover"
                />
              )
            ) : (
              <>
                {/* Poster image if supplied, otherwise restrained architectural editorial canvas */}
                {FOUNDER_VIDEO.posterUrl ? (
                  <img
                    src={FOUNDER_VIDEO.posterUrl}
                    alt="Founder introduction video frame"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-deep-green flex flex-col justify-between p-6 sm:p-10 md:p-14">
                    {/* Top Hairline Architectural Frame Header */}
                    <div className="flex items-center justify-between border-b border-warm-ivory/15 pb-4 text-xs uppercase tracking-[0.2em] text-soft-sage/75">
                      <span>{BRAND_ASSETS.brandName}</span>
                      <span className="text-warm-gold">{BRAND_ASSETS.tagline}</span>
                    </div>

                    {/* Centered Restrained Play Control or Personal Founder Note */}
                    <div className="relative flex flex-1 items-center justify-center">
                      <AnimatePresence mode="wait">
                        {!noteOpen ? (
                          <motion.div
                            key="play-state"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="flex flex-col items-center text-center"
                          >
                            <button
                              type="button"
                              onClick={handlePlayClick}
                              aria-label="Play founder introduction"
                              className="group inline-flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-warm-gold/75 bg-warm-ivory/95 text-evergreen shadow-md transition-transform duration-200 hover:scale-105 hover:bg-white focus-visible:outline-2 focus-visible:outline-warm-gold"
                            >
                              <Play
                                className="h-6 w-6 sm:h-7 sm:w-7 ml-0.5 fill-evergreen text-evergreen transition-transform duration-200 group-hover:scale-105"
                                aria-hidden="true"
                              />
                            </button>

                            <p className="mt-5 font-serif text-xl sm:text-2xl text-warm-ivory/95">
                              A Note From the Founder
                            </p>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="note-state"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="max-w-2xl mx-auto text-center px-2"
                          >
                            <blockquote className="font-serif italic text-xl sm:text-2xl md:text-[1.75rem] leading-[1.45] text-warm-ivory">
                              {FOUNDER_VIDEO.founderNote}
                            </blockquote>
                            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-warm-gold">
                              {FOUNDER_VIDEO.founderAttribution}
                            </p>
                            <button
                              type="button"
                              onClick={() => setNoteOpen(false)}
                              aria-label="Close founder note"
                              className="mt-6 inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.16em] text-soft-sage/85 border border-warm-ivory/25 hover:border-warm-ivory/60 hover:text-white transition-colors min-h-[40px]"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Return</span>
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Bottom Hairline Footer */}
                    <div className="flex items-center justify-between border-t border-warm-ivory/15 pt-4 text-xs tracking-wide text-soft-sage/70">
                      <span>{BRAND_ASSETS.promise}</span>
                      <span>Personal Sourcing &amp; Coordination</span>
                    </div>
                  </div>
                )}

                {/* Play overlay button when a custom poster image is supplied */}
                {FOUNDER_VIDEO.posterUrl && (
                  <button
                    type="button"
                    onClick={handlePlayClick}
                    aria-label="Play founder introduction video"
                    className="absolute inset-0 flex items-center justify-center bg-deep-green/25 hover:bg-deep-green/35 transition-colors"
                  >
                    <span className="inline-flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-warm-gold/80 bg-warm-ivory/95 text-evergreen shadow-md transition-transform duration-200 hover:scale-105">
                      <Play
                        className="h-6 w-6 sm:h-7 sm:w-7 ml-0.5 fill-evergreen text-evergreen"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                )}
              </>
            )}
          </div>

          <figcaption className="mt-4 text-sm text-muted-grey">
            {FOUNDER_VIDEO.caption}
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
