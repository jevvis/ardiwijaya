'use client'

import { useLanguage } from '@/contexts/LanguageContext'

const palette = ['bg-blue-600', 'bg-blue-700', 'bg-sky-600', 'bg-sky-700', 'bg-blue-800']
const colorFor = (tech: string) => palette[tech.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length]

const projects = [
  {
    number: '01',
    title: { id: "Teller & Sales Administration BNI", en: "Teller & Sales Administration, BNI" },
    description: { id: "Memproses transaksi perbankan, balancing kas tanpa selisih, melayani nasabah dengan KYC dan APU-PPT, serta mengelola administrasi penjualan.", en: "Processing banking transactions, balancing cash without differences, serving customers under KYC and AML-CFT, and managing sales administration." },
    framework: "PT BANK NEGARA INDONESIA, 2023 — 2026",
    techStack: ["Teller", "Sales Admin"],
  },
  {
    number: '02',
    title: { id: "Barista Starbucks", en: "Barista at Starbucks" },
    description: { id: "Melayani pelanggan, mengoperasikan mesin espresso dan POS, serta mengatur stok dan stock opname.", en: "Serving customers, operating espresso machines and POS, and managing stock and stock opname." },
    framework: "PT SARI COFFEE INDONESIA, 2022 — 2023",
    techStack: ["Barista", "POS"],
  },
  {
    number: '03',
    title: { id: "Barista & Assistant Supervisor Fore Kopi", en: "Barista & Assistant Supervisor, Fore Kopi" },
    description: { id: "Melayani pelanggan, membantu mengatur jadwal dan pembagian tugas tim, serta menyusun laporan operasional harian.", en: "Serving customers, helping arrange team schedules and tasks, and preparing daily operational reports." },
    framework: "PT FORE KOPI INDONESIA, 2021 — 2022",
    techStack: ["Asst. SPV", "Operasional"],
  },
  {
    number: '04',
    title: { id: "FOH & Stage Manager The White Planner", en: "FOH & Stage Manager, The White Planner" },
    description: { id: "Mengatur alur tamu di area FOH serta mengoordinasikan rundown acara dan kesiapan panggung.", en: "Managing guest flow in the FOH area and coordinating the event rundown and stage readiness." },
    framework: "THE WHITE PLANNER, 2025 — 2026",
    techStack: ["FOH", "Stage Manager"],
  },
  {
    number: '05',
    title: { id: "Content Creator Wedding & Runner", en: "Wedding Content Creator & Runner" },
    description: { id: "Mendokumentasikan momen acara serta mendukung kelancaran operasional lapangan sebagai runner.", en: "Documenting event moments and supporting smooth on-site operations as a runner." },
    framework: "HAI WEDDING PLANNER, 2024 — 2025",
    techStack: ["Content", "Runner"],
  },
  {
    number: '06',
    title: { id: "Stage Manager Taman Hati Organizer", en: "Stage Manager, Taman Hati Organizer" },
    description: { id: "Mengoordinasikan vendor, pengisi acara, dan susunan acara di area panggung.", en: "Coordinating vendors, performers, and the program order on stage." },
    framework: "TAMAN HATI ORGANIZER, 2022 — 2024",
    techStack: ["Stage", "Vendor"],
  },
  {
    number: '07',
    title: { id: "Assistant Groom & Runner Union Story", en: "Assistant Groom & Runner, Union Story" },
    description: { id: "Mendampingi kebutuhan mempelai pria serta memastikan komunikasi dan distribusi perlengkapan antar tim.", en: "Attending to the groom's needs and ensuring communication and equipment distribution between teams." },
    framework: "UNION STORY, 2021 — 2023",
    techStack: ["Runner", "Koordinasi"],
  },
]

export default function ProjectList() {
  const { lang } = useLanguage()
  const en = lang === 'en'

  return (
    <section id="technical" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--muted)] mb-3">{en ? 'BANKING & OPERATIONS PORTFOLIO' : 'PORTOFOLIO PERBANKAN & OPERASIONAL'}</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">{en ? 'Banking, F&B & Wedding Experience' : 'Pengalaman Perbankan, F&B & Wedding'}</h2>
          <p className="text-[var(--muted)] text-sm max-w-lg">
            {en
              ? 'A summary of banking, food & beverage, and wedding organizing experience.'
              : 'Ringkasan pengalaman perbankan, food & beverage, dan penyelenggaraan pernikahan.'}
          </p>
        </div>

        <div className="divide-y divide-[var(--card-border)]">
          {projects.map((project) => (
            <div
              key={project.number}
              className="group flex items-start gap-4 md:gap-8 py-6 hover:bg-[var(--card-bg)] hover:px-4 rounded-lg transition-all duration-300"
            >
              <span className="text-[var(--muted)] text-sm font-semibold mt-1 shrink-0 w-8 font-sans">{project.number}</span>

              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base mb-1">{project.title[lang]}</h3>
                <p className="text-[var(--muted)] text-sm mb-2 leading-relaxed">{project.description[lang]}</p>
                <p className="text-[var(--muted)] text-xs tracking-wider uppercase mb-3 font-semibold">{project.framework}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className={`px-2.5 py-1 rounded-md text-white text-[10px] font-semibold tracking-wide ${colorFor(tech)}`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors mt-1 shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12l5 5l10 -10" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
