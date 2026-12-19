'use client'

import type { CSSProperties, ReactNode } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'

/**
 * Versi cetak / PDF (tombol "PDF" di header). Hanya tampil saat mencetak (@media print di globals.css);
 * di layar disembunyikan sehingga tampilan situs tidak berubah.
 * 9 halaman A4 lanskap berirama gelap / biru / terang, foto penuh, dan huruf Oswald raksasa. Isi dari kamus yang sama dengan situs.
 */
const INK = '#0a1628'
const PAPER = '#eef5ff'
const BLUE = '#2563eb'
const SKY = '#38bdf8'
const NAVY = '#06172e'
const DEEP = '#0b2f66'
const MUTED = '#51627a'
const OSW = 'var(--font-oswald), Impact, sans-serif'

const BNI_IMG = ['/galeri/work-1-1.jpg', '/galeri/work-1-2.jpg', '/galeri/work-1-3.jpg', '/galeri/work-1-4.jpg', '/galeri/work-1-5.jpg']
const WED_IMG = ['/galeri/proj-1-1.jpg', '/galeri/proj-1-2.jpg', '/galeri/proj-1-3.jpg', '/galeri/proj-1-4.jpg', '/galeri/proj-1-5.jpg']

const TOTAL = 10
const PH = '209.6mm'

function Waves({ c, o }: { c: string; o: number }) {
  return (
    <svg viewBox="0 0 1440 800" preserveAspectRatio="none" style={{ position: 'absolute', left: '-14mm', top: '-13mm', width: '297mm', height: PH, opacity: o }} fill="none" stroke={c} role="presentation">
      <path d="M0 200C300 100 400 300 720 200C1040 100 1140 300 1440 200" strokeWidth="2.4" />
      <path d="M0 400C300 300 400 500 720 400C1040 300 1140 500 1440 400" strokeWidth="2.4" />
      <path d="M0 600C300 500 400 700 720 600C1040 500 1140 700 1440 600" strokeWidth="2.4" />
    </svg>
  )
}

function Page({ n, bg, color = INK, waves, footer = MUTED, children }: { n: number; bg: string; color?: string; waves?: { c: string; o: number }; footer?: string; children: ReactNode }) {
  return (
    <section className="pd-page" style={{ background: bg, color }}>
      <div className="pd-body">
        {waves ? <Waves c={waves.c} o={waves.o} /> : null}
        {children}
      </div>
      <footer className="pd-foot" style={{ color: footer, borderColor: footer, zIndex: 5 }}>
        <span>MHD. ARDI WIJAYA</span>
        <span>
          {String(n).padStart(2, '0')} / {String(TOTAL).padStart(2, '0')}
        </span>
      </footer>
    </section>
  )
}

const Tag = ({ children, c = BLUE }: { children: ReactNode; c?: string }) => (
  <p style={{ fontSize: '8pt', letterSpacing: '0.32em', fontWeight: 700, color: c, textTransform: 'uppercase' }}>{children}</p>
)
const Big = ({ children, c = INK, size = '34pt' }: { children: ReactNode; c?: string; size?: string }) => (
  <h2 style={{ fontFamily: OSW, fontSize: size, lineHeight: 1, fontWeight: 700, textTransform: 'uppercase', color: c, margin: '2mm 0 0' }}>{children}</h2>
)
const photo = (src: string, w: string, h: string, extra: CSSProperties = {}): ReactNode => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt="" style={{ width: w, height: h, objectFit: 'cover', borderRadius: '4mm', ...extra }} />
)

export default function PrintDocument() {
  const { t, lang } = useLanguage()
  const metrics: [string, string, string][] = [
    ['3.16', t('metric.ipk'), t('metric.ipk.sub')],
    ['5+', t('metric.medal'), t('metric.medal.sub')],
    ['7', t('metric.org'), t('metric.org.sub')],
    ['3', t('metric.toefl'), t('metric.toefl.sub')],
  ]
  const wedding = [4, 5, 6, 7]

  return (
    <div className="print-doc" lang={lang}>
      {/* 1 sampul */}
      <Page n={1} bg={NAVY} color="#fff" waves={{ c: SKY, o: 0.12 }} footer="#7fa6d8">
        <div style={{ position: 'absolute', right: '4mm', bottom: 0, width: '118mm', height: '150mm', background: BLUE, borderRadius: '6mm 6mm 0 0' }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/profile.png" alt="" style={{ position: 'absolute', right: '14mm', bottom: 0, height: '150mm', width: 'auto' }} />
        <Tag c={SKY}>{t('hero.role1')}</Tag>
        <svg viewBox="0 0 700 150" style={{ width: '128mm', marginTop: '6mm' }} role="img" aria-label="PORTFOLIO">
          <defs>
            <linearGradient id="pdg" x1="0" x2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor={SKY} />
            </linearGradient>
          </defs>
          <text x="0" y="128" fontFamily="Oswald, Impact, sans-serif" fontWeight="700" fontSize="165" textLength="690" lengthAdjust="spacingAndGlyphs" fill="url(#pdg)">PORTFOLIO</text>
        </svg>
        <p style={{ fontFamily: OSW, fontSize: '64pt', fontWeight: 700, lineHeight: 1, color: SKY, margin: '2mm 0 0' }}>2026</p>
        <p style={{ fontFamily: OSW, fontSize: '26pt', fontWeight: 600, textTransform: 'uppercase', marginTop: '12mm', letterSpacing: '0.04em' }}>MHD. Ardi Wijaya</p>
        <p style={{ fontSize: '10pt', maxWidth: '110mm', marginTop: '4mm', lineHeight: 1.55, color: '#cfe0f7' }}>{t('hero.tagline')}</p>
      </Page>

      {/* 2 tentang */}
      <Page n={2} bg={BLUE} color="#fff" waves={{ c: '#fff', o: 0.1 }} footer="#cfe0ff">
        <Tag c="#cfe0ff">{t('about.label')}</Tag>
        <Big c="#fff" size="40pt">{t('about.title')}</Big>
        <p style={{ fontSize: '11pt', lineHeight: 1.65, maxWidth: '235mm', marginTop: '8mm' }}>{t('about.bio1')}</p>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: '10mm', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '5mm' }}>
          {metrics.map(([v, l, s]) => (
            <div key={l} style={{ background: NAVY, borderRadius: '4mm', padding: '6mm 6mm 5mm' }}>
              <p style={{ fontFamily: OSW, fontSize: '40pt', fontWeight: 700, lineHeight: 1, color: SKY }}>{v}</p>
              <p style={{ fontSize: '8pt', letterSpacing: '0.2em', fontWeight: 700, marginTop: '2mm' }}>{l}</p>
              <p style={{ fontSize: '8pt', color: '#9db9e0', marginTop: '1.5mm', lineHeight: 1.4 }}>{s}</p>
            </div>
          ))}
        </div>
      </Page>

      {/* 3 pendidikan */}
      <Page n={3} bg={PAPER} waves={{ c: BLUE, o: 0.07 }}>
        <Tag>{t('education.label')}</Tag>
        <Big size="40pt">{t('education.title')}</Big>
        <div style={{ marginTop: '12mm', display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '8mm', maxWidth: '250mm' }}>
          <div style={{ background: '#fff', borderRadius: '5mm', padding: '10mm', borderLeft: `3mm solid ${BLUE}` }}>
            <p style={{ fontSize: '8pt', letterSpacing: '0.3em', fontWeight: 700, color: BLUE }}>{t('education.1.period')}</p>
            <p style={{ fontFamily: OSW, fontSize: '28pt', fontWeight: 700, textTransform: 'uppercase', marginTop: '2mm' }}>{t('education.1.institution')}</p>
            <p style={{ fontSize: '14pt', fontWeight: 600, color: BLUE, marginTop: '1mm' }}>{t('education.1.program')}</p>
            <p style={{ fontSize: '11pt', lineHeight: 1.6, marginTop: '5mm', color: MUTED }}>{t('education.1.desc')}</p>
          </div>
          <div style={{ background: NAVY, color: '#fff', borderRadius: '5mm', padding: '10mm', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <p style={{ fontSize: '8pt', letterSpacing: '0.3em', fontWeight: 700, color: SKY }}>{t('about.ipk')}</p>
            <p style={{ fontFamily: OSW, fontSize: '66pt', fontWeight: 700, lineHeight: 1, color: SKY }}>3.16</p>
            <p style={{ fontSize: '10pt', color: '#cfe0f7', marginTop: '2mm' }}>/ 4.00 · {t('education.1.h2')}</p>
          </div>
        </div>
      </Page>

      {/* 4 pengalaman: perbankan dan F&B */}
      <Page n={4} bg="#fff" waves={{ c: BLUE, o: 0.05 }}>
        <Tag>{t('work.label')}</Tag>
        <Big size="34pt">{t('work.title')}</Big>
        <div style={{ marginTop: '8mm', display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: '7mm' }}>
          <div style={{ background: NAVY, color: '#fff', borderRadius: '5mm', padding: '7mm 8mm' }}>
            <p style={{ fontSize: '8pt', letterSpacing: '0.25em', color: SKY, fontWeight: 700 }}>{t('work.1.period')}</p>
            <p style={{ fontFamily: OSW, fontSize: '19pt', fontWeight: 700, textTransform: 'uppercase', marginTop: '1mm' }}>{t('work.1.inst')}</p>
            <p style={{ fontSize: '11pt', fontWeight: 600, color: SKY, marginTop: '0.5mm' }}>{t('work.1.role')}</p>
            <ul style={{ marginTop: '3mm', fontSize: '8.6pt', lineHeight: 1.45, color: '#cfe0f7', paddingLeft: '4mm', listStyle: 'disc', display: 'grid', gap: '1.6mm' }}>
              {t('work.1.desc').split('|').map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <div style={{ display: 'grid', gap: '6mm' }}>
            {[2, 3].map((n) => (
              <div key={n} style={{ background: PAPER, borderRadius: '4mm', padding: '5mm 6mm', borderLeft: `2.4mm solid ${BLUE}` }}>
                <p style={{ fontSize: '8pt', letterSpacing: '0.25em', color: BLUE, fontWeight: 700 }}>{t(`work.${n}.period`)}</p>
                <p style={{ fontFamily: OSW, fontSize: '14pt', fontWeight: 700, textTransform: 'uppercase', marginTop: '1mm' }}>{t(`work.${n}.inst`)}</p>
                <p style={{ fontSize: '10pt', fontWeight: 600, color: BLUE, marginTop: '0.5mm' }}>{t(`work.${n}.role`)}</p>
                <ul style={{ marginTop: '2mm', fontSize: '8pt', lineHeight: 1.4, color: MUTED, paddingLeft: '3.5mm', listStyle: 'disc', display: 'grid', gap: '1mm' }}>
                  {t(`work.${n}.desc`).split('|').map((x) => <li key={x}>{x}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Page>

      {/* 5 pengalaman: wedding */}
      <Page n={5} bg={PAPER} waves={{ c: BLUE, o: 0.07 }}>
        <Tag>{t('work.label')}</Tag>
        <Big size="34pt">{t('work.subtitle')}</Big>
        <div style={{ marginTop: '10mm', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '6mm' }}>
          {wedding.map((n, i) => (
            <div key={n} style={{ background: i % 2 ? NAVY : '#fff', color: i % 2 ? '#fff' : INK, borderRadius: '5mm', padding: '8mm', minHeight: '58mm' }}>
              <p style={{ fontSize: '8pt', letterSpacing: '0.25em', color: i % 2 ? SKY : BLUE, fontWeight: 700 }}>{t(`work.${n}.period`)}</p>
              <p style={{ fontFamily: OSW, fontSize: '19pt', fontWeight: 700, textTransform: 'uppercase', marginTop: '1.5mm' }}>{t(`work.${n}.inst`)}</p>
              <p style={{ fontSize: '11pt', fontWeight: 600, color: i % 2 ? SKY : BLUE, marginTop: '1mm' }}>{t(`work.${n}.role`)}</p>
              <p style={{ fontSize: '10pt', lineHeight: 1.5, marginTop: '3mm', color: i % 2 ? '#cfe0f7' : MUTED }}>{t(`work.${n}.desc`)}</p>
            </div>
          ))}
        </div>
      </Page>

      {/* 6 foto BNI */}
      <Page n={6} bg={DEEP} color="#fff" waves={{ c: SKY, o: 0.1 }} footer="#9db9e0">
        <Tag c={SKY}>BNI</Tag>
        <Big c="#fff" size="30pt">{t('work.1.sub')}</Big>
        <div style={{ position: 'absolute', left: 0, right: 0, top: '28mm', bottom: '6mm', display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '4mm' }}>
          {photo(BNI_IMG[0], '100%', '100%', { gridRow: 'span 2', borderRadius: '5mm' })}
          {BNI_IMG.slice(1, 5).map((s) => <div key={s} style={{ position: 'relative' }}>{photo(s, '100%', '100%', { position: 'absolute', inset: 0, borderRadius: '4mm' })}</div>)}
        </div>
      </Page>

      {/* 7 foto wedding */}
      <Page n={7} bg={PAPER} waves={{ c: BLUE, o: 0.07 }}>
        <Tag>{t('proj.label')}</Tag>
        <Big size="34pt">{t('proj.title')}</Big>
        <p style={{ fontSize: '10pt', color: MUTED, marginTop: '2mm' }}>{t('proj.subtitle')}</p>
        <div style={{ position: 'absolute', left: 0, right: 0, top: '34mm', bottom: '6mm', display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '4mm' }}>
          {photo(WED_IMG[0], '100%', '100%', { gridRow: 'span 2', borderRadius: '5mm' })}
          {WED_IMG.slice(1, 5).map((s) => <div key={s} style={{ position: 'relative' }}>{photo(s, '100%', '100%', { position: 'absolute', inset: 0, borderRadius: '4mm' })}</div>)}
        </div>
      </Page>

      {/* 8 sertifikat */}
      <Page n={8} bg={PAPER} waves={{ c: BLUE, o: 0.07 }}>
        <Tag>{t('awards.label')}</Tag>
        <Big size="30pt">{t('awards.title')}</Big>
        <div style={{ marginTop: '7mm', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '4mm' }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n}>
              <div style={{ background: '#fff', border: `0.4mm solid ${PAPER}`, borderRadius: '3mm', padding: '2mm', height: '62mm', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/galeri/cert-${n}.jpg`} alt="" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
              </div>
              <p style={{ fontSize: '8.4pt', fontWeight: 700, marginTop: '2.5mm', lineHeight: 1.3 }}>{t(`award.${n}.title`)}</p>
              <p style={{ fontSize: '7.4pt', color: MUTED, marginTop: '1mm', lineHeight: 1.35 }}>{t(`award.${n}.issuer`)} · {t(`award.${n}.year`)}</p>
            </div>
          ))}
        </div>
      </Page>

      {/* 9 keahlian */}
      <Page n={9} bg={NAVY} color="#fff" waves={{ c: SKY, o: 0.1 }} footer="#7fa6d8">
        <Tag c={SKY}>{t('skills.label')}</Tag>
        <Big c="#fff" size="36pt">{t('skills.title')}</Big>
        <div style={{ marginTop: '8mm', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '6mm' }}>
          {[1, 2].map((n) => (
            <div key={n} style={{ background: '#0d2a52', borderRadius: '4mm', padding: '6mm 7mm' }}>
              <p style={{ fontSize: '8pt', letterSpacing: '0.25em', color: SKY, fontWeight: 700 }}>{t(`skills.card${n}.tag`)}</p>
              <div style={{ marginTop: '3mm', display: 'flex', flexWrap: 'wrap', gap: '2mm' }}>
                {t(`skills.card${n}.tags`).split('|').map((x) => (
                  <span key={x} style={{ fontSize: '8.5pt', fontWeight: 600, background: '#143a70', borderRadius: '99mm', padding: '1.2mm 3.2mm' }}>{x}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '6mm', display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '4mm' }}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} style={{ background: '#0d2a52', borderRadius: '3mm', padding: '4mm' }}>
              <p style={{ fontFamily: OSW, fontSize: '14pt', fontWeight: 700, color: SKY }}>{String(n).padStart(2, '0')}</p>
              <p style={{ fontSize: '9pt', fontWeight: 700, marginTop: '0.5mm' }}>{t(`personal.soft.${n}.t`)}</p>
            </div>
          ))}
        </div>
        <p style={{ marginTop: '5mm', fontSize: '9.5pt', color: '#cfe0f7' }}><b style={{ color: SKY }}>Microsoft Office</b> · Word · Excel · PowerPoint</p>
      </Page>

      {/* 10 kontak */}
      <Page n={10} bg={BLUE} color="#fff" waves={{ c: '#fff', o: 0.12 }} footer="#cfe0ff">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/profile.png" alt="" style={{ position: 'absolute', right: '10mm', bottom: 0, height: '130mm', width: 'auto' }} />
        <Tag c="#cfe0ff">{t('contact.label')}</Tag>
        <p style={{ fontFamily: OSW, fontSize: '56pt', fontWeight: 700, lineHeight: 1, textTransform: 'uppercase', marginTop: '3mm' }}>{t('contact.title')}</p>
        <p style={{ fontSize: '11pt', maxWidth: '130mm', marginTop: '5mm', lineHeight: 1.6 }}>{t('contact.subtitle')}</p>
        <div style={{ marginTop: '12mm', display: 'grid', gap: '4mm', maxWidth: '120mm' }}>
          {[['WhatsApp', '+62 822-7703-8424'], ['Email', 'wijayaardi611@gmail.com'], [t('contact.location'), 'Medan']].map(([k, v]) => (
            <div key={k} style={{ background: NAVY, borderRadius: '99mm', padding: '4mm 9mm' }}>
              <p style={{ fontSize: '7.5pt', letterSpacing: '0.25em', color: SKY, fontWeight: 700 }}>{k}</p>
              <p style={{ fontSize: '13pt', fontWeight: 700, marginTop: '0.5mm' }}>{v}</p>
            </div>
          ))}
        </div>
      </Page>
    </div>
  )
}
