import {useEffect, useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight} from 'lucide-react';
import {IMAGES} from '../data/salonData';
import {useBrand} from '../context/BrandContext';
import {SalonLogo} from './SalonLogo';

interface CinematicIntroProps {
  visible: boolean;
  onComplete: () => void;
}

interface SparkleMote {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
}

export function CinematicIntro({visible, onComplete}: CinematicIntroProps) {
  const {config} = useBrand();
  const [stage, setStage] = useState<'curtain' | 'parting' | 'reveal' | 'exit'>('curtain');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const motes = useMemo<SparkleMote[]>(() => {
    return Array.from({length: 22}, (_, idx) => ({
      id: idx,
      left: `${18 + ((idx * 37) % 64)}%`,
      top: `${14 + ((idx * 29) % 72)}%`,
      size: 2 + (idx % 3),
      delay: (idx % 7) * 0.28,
      duration: 2.8 + (idx % 4) * 0.6,
    }));
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (!visible) return;

    if (prefersReducedMotion) {
      setStage('reveal');
      const timer = window.setTimeout(() => {
        setStage('exit');
        window.setTimeout(onComplete, 400);
      }, 2200);
      return () => window.clearTimeout(timer);
    }

    setStage('curtain');
    const t1 = window.setTimeout(() => setStage('parting'), 650);
    const t2 = window.setTimeout(() => setStage('reveal'), 1850);
    const t3 = window.setTimeout(() => setStage('exit'), 5200);
    const t4 = window.setTimeout(onComplete, 5950);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [visible, prefersReducedMotion, onComplete]);

  const handleSkip = () => {
    setStage('exit');
    window.setTimeout(onComplete, 250);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{opacity: 1}}
          animate={{opacity: stage === 'exit' ? 0 : 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0E060B] text-[#FCF9F4]"
          role="dialog"
          aria-modal="true"
          aria-label="Maison Amarante cinematic salon introduction"
        >
          {/* Ambient golden studio spotlight backdrop */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 62% 72% at 50% 42%, rgba(216, 183, 128, 0.22) 0%, rgba(74, 20, 36, 0.35) 45%, rgba(14, 6, 11, 0.98) 82%)',
            }}
          />

          {/* Center atelier stage & portrait */}
          <div className="relative z-10 flex h-full w-full max-w-6xl flex-col items-center justify-center px-6">
            <motion.div
              initial={{opacity: 0, scale: 1.06}}
              animate={{
                opacity: stage === 'curtain' ? 0.12 : 1,
                scale: stage === 'parting' || stage === 'reveal' ? 1 : 1.04,
              }}
              transition={{duration: prefersReducedMotion ? 0.3 : 1.8, ease: [0.16, 1, 0.3, 1]}}
              className="relative flex items-center justify-center"
            >
              {/* Soft golden halo behind woman */}
              <div
                className="pointer-events-none absolute -inset-12 rounded-full blur-3xl transition-opacity duration-1000"
                style={{
                  background:
                    'radial-gradient(circle, rgba(216,183,128,0.34) 0%, rgba(198,159,99,0.08) 55%, transparent 75%)',
                  opacity: stage === 'reveal' ? 1 : 0.4,
                }}
              />

              {/* Realistic salon editorial portrait */}
              <div className="relative h-[58vh] max-h-[540px] w-[76vw] max-w-[390px] overflow-hidden rounded-t-[180px] border border-[#D8B780]/35 shadow-2xl">
                <img
                  src={IMAGES.introPortrait}
                  alt="Elegant guest standing in candlelit Maison Amarante beauty studio"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E060B] via-[#0E060B]/25 to-transparent" />
              </div>

              {/* Subtle golden transformation particles */}
              {!prefersReducedMotion && (
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  {motes.map((mote) => (
                    <motion.span
                      key={mote.id}
                      initial={{opacity: 0, y: 18, scale: 0.5}}
                      animate={
                        stage === 'parting' || stage === 'reveal'
                          ? {
                              opacity: [0, 0.85, 0.2, 0.9, 0],
                              y: [-6, -34],
                              scale: [0.6, 1.15, 0.7],
                            }
                          : {opacity: 0}
                      }
                      transition={{
                        duration: mote.duration,
                        delay: mote.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      style={{
                        left: mote.left,
                        top: mote.top,
                        width: mote.size,
                        height: mote.size,
                        boxShadow: '0 0 10px 2px rgba(231, 207, 165, 0.7)',
                      }}
                      className="absolute rounded-full bg-[#F3DFB9]"
                    />
                  ))}
                </div>
              )}
            </motion.div>

            {/* Brand logo, name & tagline reveal */}
            <motion.div
              initial={{opacity: 0, y: 18}}
              animate={{
                opacity: stage === 'reveal' || stage === 'exit' ? 1 : 0,
                y: stage === 'reveal' || stage === 'exit' ? 0 : 18,
              }}
              transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
              className="relative z-20 -mt-14 flex flex-col items-center text-center"
            >
              <div className="mb-3 flex items-center justify-center">
                <SalonLogo variant="gold" size="lg" showWordmark={false} />
              </div>
              <h1 className="gold-shimmer-text font-display text-4xl sm:text-6xl font-semibold tracking-tight">
                {config.brandName}
              </h1>
              <p className="mt-2 text-xs sm:text-sm tracking-[0.22em] uppercase text-[#E7CFA5]/90">
                {config.tagline}
              </p>
            </motion.div>
          </div>

          {/* Left & Right Velvet Curtains */}
          {!prefersReducedMotion && (
            <>
              <motion.div
                initial={{x: '0%'}}
                animate={{
                  x: stage === 'curtain' ? '0%' : '-102%',
                }}
                transition={{duration: 1.55, ease: [0.22, 1, 0.36, 1]}}
                className="velvet-curtain-left pointer-events-none absolute inset-y-0 left-0 z-30 w-1/2 border-r border-[#C69F63]/35"
              >
                <div
                  className="h-full w-full"
                  style={{
                    background:
                      'radial-gradient(circle at 85% 45%, rgba(216,183,128,0.16) 0%, transparent 55%)',
                  }}
                />
              </motion.div>
              <motion.div
                initial={{x: '0%'}}
                animate={{
                  x: stage === 'curtain' ? '0%' : '102%',
                }}
                transition={{duration: 1.55, ease: [0.22, 1, 0.36, 1]}}
                className="velvet-curtain-right pointer-events-none absolute inset-y-0 right-0 z-30 w-1/2 border-l border-[#C69F63]/35"
              >
                <div
                  className="h-full w-full"
                  style={{
                    background:
                      'radial-gradient(circle at 15% 45%, rgba(216,183,128,0.16) 0%, transparent 55%)',
                  }}
                />
              </motion.div>
            </>
          )}

          {/* Skip Intro / Enter Immediately */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute top-5 right-5 z-40 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D8B780]/40 bg-[#160A12]/80 px-5 py-2.5 text-xs font-medium tracking-wide text-[#F7F1E7] backdrop-blur-md transition-colors hover:border-[#D8B780] hover:bg-[#230F1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B780]"
          >
            <span>Skip Intro</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
