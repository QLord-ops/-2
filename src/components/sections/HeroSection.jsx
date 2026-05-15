import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Container from '../ui/Container'
import Button from '../ui/Button'
import TrustBadge from '../ui/TrustBadge'
const heroVideo = '/hero-video.mp4'
const heroMobileVideo = '/hero-mobile.mp4'

const headlineWords = [
  'Надійні двері,',
  'ворота та',
  'металеві конструкції',
  'у Харкові',
]

const trustItems = [
  { numericTarget: 27, suffix: '+', label: 'років досвіду' },
  { numericTarget: 10000, suffix: '+', label: 'клієнтів' },
  { label: 'Індивідуальні рішення', icon: 'custom' },
  { label: 'Професійний монтаж', icon: 'tools' },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.2,
    },
  },
}

const wordVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

export default function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 0.5], [0, 80])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.3], [0.92, 0.97])

  return (
    <section
      ref={ref}
      className="hero-section"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        background: 'var(--color-graphite-950)',
      }}
    >
      {/* Background video with parallax */}
      <motion.div
        className="hero-bg-wrap"
        style={{
          position: 'absolute',
          inset: '-10%',
          y: bgY,
          scale: 1.05,
        }}
      >
        <video
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/metalevi-dveri/dveri-1.png"
          className="hero-video hero-video-desktop"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <video
          src={heroMobileVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/metalevi-dveri/dveri-1.png"
          className="hero-video hero-video-mobile"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </motion.div>

      {/* Dark gradient overlay */}
      <div
        className="hero-overlay-main"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(105deg, rgba(13,14,16,0.88) 0%, rgba(13,14,16,0.72) 35%, rgba(13,14,16,0.5) 70%, rgba(13,14,16,0.35) 100%)',
          pointerEvents: 'none',
        }}
      />
      <motion.div
        className="hero-overlay-bottom"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(13,14,16,0.7) 0%, transparent 45%)',
          opacity: overlayOpacity,
          pointerEvents: 'none',
        }}
      />
      <div
        className="hero-overlay-left"
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: '60%',
          background: 'linear-gradient(90deg, rgba(13,14,16,0.4) 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Main content */}
      <div className="hero-main-area" style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
        <Container>
          <div
            className="hero-content"
            style={{
              position: 'relative',
              zIndex: 1,
              paddingTop: 'var(--space-128)',
              paddingBottom: 'var(--space-64)',
              maxWidth: '40rem',
              marginRight: 'auto',
              marginLeft: 0,
              overflow: 'hidden',
            }}
          >
            <motion.h1
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--hero-title-size, var(--text-hero))',
                fontWeight: 'var(--weight-extrabold)',
                lineHeight: 'var(--leading-tight)',
                letterSpacing: 'var(--tracking-tight)',
                color: 'var(--color-white)',
                marginBottom: 'var(--space-24)',
              }}
            >
              {headlineWords.map((word, i) => (
                <motion.span key={i} variants={wordVariants} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} style={{ display: 'block' }}>
                  {word}
                </motion.span>
              ))}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontSize: 'var(--text-body)',
                lineHeight: 'var(--leading-relaxed)',
                color: 'rgba(255,255,255,0.78)',
                marginBottom: 'var(--space-48)',
              }}
            >
              Виробництво, замір, монтаж та індивідуальні рішення для квартир, приватних будинків і комерційних об'єктів.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontSize: 'var(--text-body)',
                lineHeight: 'var(--leading-relaxed)',
                color: 'rgba(255,255,255,0.78)',
                marginBottom: 'var(--space-20)',
              }}
            >
              Робимо всі види загальнобудівельних робіт.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="hero-evidnovlennya"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 0.875rem',
                borderRadius: '0 8px 8px 0',
                borderLeft: '3px solid var(--color-accent)',
                background: 'rgba(255,255,255,0.06)',
                marginBottom: 'var(--space-48)',
                maxWidth: '100%',
              }}
            >
              <span style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'rgba(255,255,255,0.9)', letterSpacing: '0.02em' }}>
                Працюємо за програмою{' '}
                <span style={{ color: 'var(--color-accent)', fontWeight: 600 }}>єВідновлення</span>
              </span>
            </motion.div>
            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <Button openCallback variant="primary" arrow>
                Отримати консультацію та розрахунок вартості
              </Button>
            </motion.div>
          </div>
        </Container>
      </div>

      {/* Trust strip — full-width bar at the bottom */}
      <div
        className="hero-trust-strip"
        style={{
          position: 'relative',
          zIndex: 2,
          background: 'rgba(13,14,16,0.65)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <Container>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '1.75rem 0',
            }}
            className="hero-trust-row"
          >
            {trustItems.map((item, i) => (
              <TrustBadge
                key={item.label}
                numericTarget={item.numericTarget}
                suffix={item.suffix}
                label={item.label}
                icon={item.icon}
                index={i}
                delay={0.1 + i * 0.08}
              />
            ))}
          </div>
        </Container>
      </div>

      <style>{`
        .hero-video-desktop { display: block; }
        .hero-video-mobile { display: none; }
        .hero-section {
          --hero-title-size: var(--text-hero);
        }
        @media (max-width: 768px) {
          .hero-video-desktop { display: none; }
          .hero-video-mobile { display: block; }
        }
        .hero-bg-wrap .hero-video {
          position: absolute;
          inset: 0;
        }
        @media (max-width: 1024px) {
          .hero-content {
            padding-top: 7rem !important;
            padding-bottom: 3rem !important;
            max-width: 36rem !important;
          }
          .hero-overlay-main {
            background: linear-gradient(105deg, rgba(13,14,16,0.55) 0%, rgba(13,14,16,0.45) 40%, rgba(13,14,16,0.3) 75%, rgba(13,14,16,0.2) 100%) !important;
          }
          .hero-overlay-left {
            width: 70% !important;
          }
          .hero-bg-wrap {
            inset: -8% !important;
          }
        }
        @media (max-width: 768px) {
          .hero-section {
            min-height: 120dvh !important;
          }
          .hero-main-area {
            align-items: flex-start !important;
            padding-bottom: 4rem !important;
          }
          .hero-content {
            padding-top: 6rem !important;
            padding-bottom: 2.5rem !important;
            max-width: 100% !important;
            overflow: hidden !important;
          }
          .hero-content p,
          .hero-content h1 {
            overflow-wrap: break-word !important;
            word-wrap: break-word !important;
          }
          .hero-buttons button,
          .hero-buttons a {
            white-space: normal !important;
            word-break: break-word !important;
            max-width: 100% !important;
            text-align: center !important;
          }
          .hero-evidnovlennya {
            max-width: 100% !important;
          }
          .hero-overlay-left {
            width: 80% !important;
          }
          .hero-overlay-main {
            background: linear-gradient(105deg, rgba(13,14,16,0.5) 0%, rgba(13,14,16,0.4) 45%, rgba(13,14,16,0.28) 85%, rgba(13,14,16,0.18) 100%) !important;
          }
          .hero-overlay-left {
            background: linear-gradient(90deg, rgba(13,14,16,0.25) 0%, transparent 100%) !important;
          }
          .hero-overlay-bottom {
            background: linear-gradient(to top, rgba(13,14,16,0.4) 0%, transparent 50%) !important;
          }
          .hero-bg-wrap {
            inset: -15% !important;
          }
          .hero-trust-row {
            flex-wrap: wrap !important;
            padding: 1.25rem 0 !important;
          }
          .trust-badge-item {
            flex: 1 1 45% !important;
            padding: 0.75rem 0 !important;
            border-left: none !important;
          }
          .hero-buttons {
            gap: 0.75rem !important;
          }
        }
        @media (max-width: 640px) {
          .hero-section {
            min-height: 125dvh !important;
            --hero-title-size: clamp(1.9rem, 6vw + 0.4rem, 2.3rem);
          }
          .hero-main-area {
            padding-bottom: 5rem !important;
          }
          .hero-content {
            padding-top: 5.5rem !important;
            padding-bottom: 2rem !important;
          }
          .hero-overlay-left {
            width: 90% !important;
          }
          .hero-bg-wrap {
            inset: -15% !important;
          }
          .hero-overlay-main {
            background: linear-gradient(105deg, rgba(13,14,16,0.45) 0%, rgba(13,14,16,0.35) 50%, rgba(13,14,16,0.22) 100%) !important;
          }
          .hero-overlay-left {
            background: linear-gradient(90deg, rgba(13,14,16,0.2) 0%, transparent 100%) !important;
          }
          .hero-overlay-bottom {
            background: linear-gradient(to top, rgba(13,14,16,0.35) 0%, transparent 55%) !important;
          }
        }
        @media (max-width: 480px) {
          .hero-section {
            min-height: 130dvh !important;
            --hero-title-size: clamp(1.7rem, 6vw + 0.2rem, 2.1rem);
          }
          .hero-main-area {
            padding-bottom: 6rem !important;
          }
          .hero-content {
            padding-top: 5rem !important;
            padding-bottom: 1.5rem !important;
          }
          .hero-overlay-left {
            width: 100% !important;
            background: linear-gradient(90deg, rgba(13,14,16,0.18) 0%, rgba(13,14,16,0.08) 50%, transparent 100%) !important;
          }
          .hero-overlay-main {
            background: linear-gradient(105deg, rgba(13,14,16,0.4) 0%, rgba(13,14,16,0.3) 50%, rgba(13,14,16,0.18) 100%) !important;
          }
          .hero-overlay-bottom {
            background: linear-gradient(to top, rgba(13,14,16,0.3) 0%, transparent 60%) !important;
          }
          .hero-bg-wrap {
            inset: -12% !important;
          }
          .trust-badge-item {
            flex: 1 1 100% !important;
            padding: 0.625rem 0 !important;
          }
          .hero-trust-row {
            padding: 1rem 0 !important;
          }
          .hero-buttons {
            flex-direction: column !important;
            gap: 0.625rem !important;
          }
          .hero-buttons > div {
            width: 100% !important;
          }
          .hero-buttons a,
          .hero-buttons > div > a {
            width: 100% !important;
            justify-content: center !important;
          }
        }
        @media (max-width: 360px) {
          .hero-content {
            padding-top: 4.5rem !important;
            padding-bottom: 1.25rem !important;
          }
          .hero-section {
            --hero-title-size: clamp(1.6rem, 5.5vw + 0.2rem, 1.9rem);
          }
        }
      `}</style>
    </section>
  )
}
