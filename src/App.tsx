import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Menu,
  Phone,
  QrCode,
  X,
} from 'lucide-react';
import {
  Language,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  ProjectCategory,
  STUDIO_PROFILE,
  UI_COPY,
} from './data/portfolioData';
import { GraphicSpecimenVisual } from './components/GraphicSpecimenVisual';
import { ProjectModal } from './components/ProjectModal';
import { BusinessCardModal } from './components/BusinessCardModal';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [cardModalOpen, setCardModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Contact Inquiry State
  const [formName, setFormName] = useState('');
  const [formContact, setFormContact] = useState('');
  const [formScope, setFormScope] = useState('Residential Interior');
  const [formLocation, setFormLocation] = useState('');
  const [formNotes, setFormNotes] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PORTFOLIO_PROJECTS;
    if (activeCategory === 'beforeAfter') {
      return PORTFOLIO_PROJECTS.filter((p) => p.hasBeforeAfter);
    }
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const getCategoryCount = (catId: ProjectCategory): number => {
    if (catId === 'all') return PORTFOLIO_PROJECTS.length;
    if (catId === 'beforeAfter') {
      return PORTFOLIO_PROJECTS.filter((p) => p.hasBeforeAfter).length;
    }
    return PORTFOLIO_PROJECTS.filter((p) => p.category === catId).length;
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleInquireFromProject = (projectTitle: string) => {
    setFormNotes((prev) => {
      const prefix =
        lang === 'en'
          ? `Reference project: ${projectTitle}. `
          : `सन्दर्भ परियोजना: ${projectTitle}। `;
      return prev.includes(projectTitle) ? prev : `${prefix}${prev}`;
    });
    setFormSubmitted(false);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formContact.trim()) return;
    setFormSubmitted(true);
  };

  const resetInquiry = () => {
    setFormName('');
    setFormContact('');
    setFormLocation('');
    setFormNotes('');
    setFormSubmitted(false);
  };

  const marqueeItems = UI_COPY.marqueeItems[lang];

  return (
    <div id="top" className="min-h-screen bg-[#FAFAFA] text-[#09090B] flex flex-col">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-zinc-950 whitespace-nowrap shrink-0"
          >
            {STUDIO_PROFILE.name}
          </a>

          {/* Zone 2: 4 Single-line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
          >
            <a
              href="#projects"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.projects[lang]}
            </a>
            <a
              href="#capabilities"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.capabilities[lang]}
            </a>
            <a
              href="#about"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.about[lang]}
            </a>
            <a
              href="#contact"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.contact[lang]}
            </a>
          </nav>

          {/* Zone 3: Single Primary Action (+ mobile menu trigger on <md) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-white bg-[#09090B] rounded-lg hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
            >
              {UI_COPY.nav.cta[lang]}
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-800 hover:bg-zinc-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-zinc-200 bg-white px-5 py-4 space-y-2">
            {[
              { href: '#projects', label: UI_COPY.nav.projects[lang] },
              { href: '#capabilities', label: UI_COPY.nav.capabilities[lang] },
              { href: '#about', label: UI_COPY.nav.about[lang] },
              { href: '#contact', label: UI_COPY.nav.contact[lang] },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 text-sm font-medium text-zinc-800 hover:text-[#DC2626] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Split Section */}
        <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Typographic Column */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8 py-1">
              <div className="space-y-5">
                {/* Eyebrow + Bilingual Toggle */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-medium tracking-wide text-zinc-600">
                    {UI_COPY.hero.kicker[lang]}
                  </p>
                  <div
                    role="group"
                    aria-label="Language switch"
                    className="inline-flex items-center p-0.5 bg-zinc-200/75 rounded-lg"
                  >
                    <button
                      type="button"
                      onClick={() => setLang('en')}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        lang === 'en'
                          ? 'bg-white text-zinc-950 shadow-sm'
                          : 'text-zinc-600 hover:text-zinc-950'
                      }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang('ne')}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        lang === 'ne'
                          ? 'bg-white text-zinc-950 shadow-sm'
                          : 'text-zinc-600 hover:text-zinc-950'
                      }`}
                    >
                      नेपाली
                    </button>
                  </div>
                </div>

                {/* Display Headline */}
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight leading-[1.06] text-zinc-950 text-balance max-w-2xl">
                  {UI_COPY.hero.headline[lang]}
                </h1>

                {/* Lead Copy */}
                <p className="text-[15px] sm:text-base leading-relaxed text-zinc-600 max-w-[58ch]">
                  {UI_COPY.hero.lead[lang]}
                </p>

                {/* Discipline Metadata Line */}
                <p className="text-xs sm:text-[13px] text-zinc-500 pt-1">
                  {STUDIO_PROFILE.role[lang]}
                </p>
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#DC2626] text-white text-sm font-medium hover:bg-[#B91C1C] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{UI_COPY.hero.primaryCta[lang]}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setCardModalOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-zinc-300 bg-white text-zinc-900 text-sm font-medium hover:border-zinc-900 transition-colors whitespace-nowrap shrink-0"
                >
                  <QrCode className="w-4 h-4 text-zinc-600" />
                  <span>{UI_COPY.hero.secondaryCta[lang]}</span>
                </button>
              </div>
            </div>

            {/* Right Dominant Hero Visual */}
            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() => setSelectedProject(PORTFOLIO_PROJECTS[0])}
                className="group relative block w-full h-72 sm:h-96 lg:h-full min-h-[340px] rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-200 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                <img
                  src={STUDIO_PROFILE.heroImage}
                  alt={UI_COPY.hero.heroCaptionTitle[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="font-display text-base sm:text-lg font-semibold tracking-tight">
                      {UI_COPY.hero.heroCaptionTitle[lang]}
                    </p>
                    <p className="text-xs text-zinc-200 mt-0.5">
                      {UI_COPY.hero.heroCaptionMeta[lang]}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center shrink-0 group-hover:bg-[#DC2626] group-hover:border-[#DC2626] transition-colors">
                    <ArrowUpRight className="w-4 h-4 text-white" />
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Full-Width 4-Column Quantitative Proof Strip Below Hero Split */}
          <div className="mt-10 pt-8 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {UI_COPY.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="space-y-1 sm:border-r sm:last:border-r-0 border-zinc-200 sm:pr-6"
              >
                <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 tabular-nums">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm text-zinc-600">{metric.label[lang]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle Architectural Scope Marquee Divider */}
        <div className="border-y border-zinc-200 bg-white overflow-hidden py-3.5">
          <div className="animate-marquee">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-6 px-4 text-xs sm:text-sm text-zinc-500 whitespace-nowrap"
              >
                <span className="font-editorial italic text-base text-zinc-700">{item}</span>
                <span aria-hidden="true" className="text-zinc-300">
                  ·
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Selected Works / Project Portfolio */}
        <section id="projects" className="max-w-[1240px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-medium text-[#DC2626] tracking-wide">
                {UI_COPY.portfolio.eyebrow[lang]}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 text-balance">
                {UI_COPY.portfolio.heading[lang]}
              </h2>
              <p className="text-[15px] text-zinc-600 leading-relaxed">
                {UI_COPY.portfolio.description[lang]}
              </p>
            </div>
          </div>

          {/* Interactive Filter Bar (Functional Segmented Buttons) */}
          <div className="mb-8 overflow-x-auto pb-2">
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="inline-flex items-center gap-1.5 p-1 bg-zinc-200/70 rounded-xl"
            >
              {UI_COPY.categories.map((cat) => {
                const count = getCategoryCount(cat.id);
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                      isActive
                        ? 'bg-white text-zinc-950 shadow-sm'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    {cat.label[lang]} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => {
              const isFeatured = activeCategory === 'all' && idx === 0;
              return (
                <article
                  key={project.id}
                  className={`group bg-white rounded-2xl border border-zinc-200 overflow-hidden transition-colors hover:border-zinc-400 flex flex-col ${
                    isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="w-full text-left flex-1 flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                  >
                    {/* Media Container */}
                    <div
                      className={`relative w-full overflow-hidden bg-zinc-100 ${
                        isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      }`}
                    >
                      {project.isGraphicSpecimen ? (
                        <GraphicSpecimenVisual compact={!isFeatured} />
                      ) : project.imageUrl ? (
                        <img
                          src={project.imageUrl}
                          alt={project.title[lang]}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full bg-zinc-900 text-white flex items-center justify-center p-6 text-sm">
                          {project.title[lang]}
                        </div>
                      )}
                    </div>

                    {/* Clean Unboxed Metadata & Title */}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4 w-full">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                          <span>{project.location[lang]}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{project.area}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{project.year}</span>
                          {project.hasBeforeAfter && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#DC2626] font-medium">
                                {UI_COPY.portfolio.beforeAfterTag[lang]}
                              </span>
                            </>
                          )}
                        </div>

                        <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 group-hover:text-[#DC2626] transition-colors">
                          {project.title[lang]}
                        </h3>
                        <p className="text-sm text-zinc-600 leading-relaxed">
                          {project.subtitle[lang]}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-zinc-100 flex items-center justify-between text-xs font-medium text-zinc-800">
                        <span>{UI_COPY.portfolio.viewCaseStudy[lang]}</span>
                        <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#DC2626] transition-colors" />
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* Practice, Portrait & Capabilities Section */}
        <section id="capabilities" className="bg-white border-y border-zinc-200">
          <div id="about" className="max-w-[1240px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Portrait & Practice Summary */}
              <div className="lg:col-span-5 space-y-6">
                <div className="aspect-square rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100">
                  <img
                    src={STUDIO_PROFILE.portraitImage}
                    alt={STUDIO_PROFILE.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#DC2626] tracking-wide">
                    {UI_COPY.about.eyebrow[lang]}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 text-balance">
                    {UI_COPY.about.heading[lang]}
                  </h2>
                  <p className="text-[15px] leading-relaxed text-zinc-600">
                    {UI_COPY.about.bio1[lang]}
                  </p>
                  <p className="text-[15px] leading-relaxed text-zinc-600">
                    {UI_COPY.about.bio2[lang]}
                  </p>
                </div>
              </div>

              {/* Right Column: Editorial Numbered Capabilities */}
              <div className="lg:col-span-7 lg:pl-6 space-y-6">
                <div className="pb-4 border-b border-zinc-200 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950">
                    {UI_COPY.about.capabilitiesHeading[lang]}
                  </h3>
                  <span className="text-xs text-zinc-500">
                    {STUDIO_PROFILE.serviceAreas[lang]}
                  </span>
                </div>

                <div className="divide-y divide-zinc-200">
                  {UI_COPY.about.capabilities.map((cap) => (
                    <div key={cap.num} className="py-6 first:pt-2 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6">
                      <div className="sm:col-span-2">
                        <span className="font-display text-sm font-semibold text-[#DC2626] tabular-nums">
                          {cap.num}.
                        </span>
                      </div>
                      <div className="sm:col-span-10 space-y-1.5">
                        <h4 className="font-display text-lg font-semibold tracking-tight text-zinc-950">
                          {cap.title[lang]}
                        </h4>
                        <p className="text-[15px] leading-relaxed text-zinc-600">
                          {cap.desc[lang]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Project Inquiry Section */}
        <section id="contact" className="max-w-[1240px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Direct Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#DC2626] tracking-wide">
                  {UI_COPY.contact.eyebrow[lang]}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 text-balance">
                  {UI_COPY.contact.heading[lang]}
                </h2>
                <p className="text-[15px] leading-relaxed text-zinc-600">
                  {UI_COPY.contact.subtitle[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-200 space-y-3.5 text-sm text-zinc-700">
                <a
                  href={`tel:${STUDIO_PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 hover:text-[#DC2626] transition-colors"
                >
                  <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
                  <span className="tabular-nums font-medium">{STUDIO_PROFILE.phone}</span>
                </a>
                <a
                  href={`mailto:${STUDIO_PROFILE.email}`}
                  className="flex items-center gap-3 hover:text-[#DC2626] transition-colors"
                >
                  <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
                  <span className="font-medium">{STUDIO_PROFILE.email}</span>
                </a>
                <div className="flex items-center gap-3 text-zinc-600">
                  <MapPin className="w-4 h-4 text-zinc-400 shrink-0" />
                  <span>{STUDIO_PROFILE.officeAddress[lang]}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setCardModalOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#09090B] text-white text-xs font-medium hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>{UI_COPY.contact.openCard[lang]}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-300 bg-white text-zinc-800 text-xs font-medium hover:border-zinc-900 transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedLink ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-zinc-500" />
                  )}
                  <span>
                    {copiedLink ? UI_COPY.contact.copied[lang] : UI_COPY.contact.copyLink[lang]}
                  </span>
                </button>
              </div>
            </div>

            {/* Right Inquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-zinc-200 p-6 sm:p-8">
              {formSubmitted ? (
                <div className="py-8 space-y-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-zinc-950">
                    {UI_COPY.contact.form.sentTitle[lang]}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed max-w-lg">
                    {UI_COPY.contact.form.sentBody[lang]}
                  </p>
                  <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-700 space-y-1">
                    <p>
                      <strong>{UI_COPY.contact.form.name[lang]}:</strong> {formName}
                    </p>
                    <p>
                      <strong>{UI_COPY.contact.form.contactInfo[lang]}:</strong> {formContact}
                    </p>
                    <p>
                      <strong>{UI_COPY.contact.form.service[lang]}:</strong> {formScope}
                      {formLocation ? ` · ${formLocation}` : ''}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={`mailto:${STUDIO_PROFILE.email}?subject=${encodeURIComponent(
                        `Project Inquiry: ${formScope} (${formName})`
                      )}&body=${encodeURIComponent(
                        `Name: ${formName}\nContact: ${formContact}\nLocation: ${formLocation}\n\n${formNotes}`
                      )}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#DC2626] text-white text-xs font-medium hover:bg-[#B91C1C] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'Open in Email Client' : 'इमेल एपमा पठाउनुहोस्'}</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetInquiry}
                      className="px-4 py-2.5 rounded-lg border border-zinc-200 text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition-colors"
                    >
                      {UI_COPY.contact.form.sendAnother[lang]}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-zinc-700">
                        {UI_COPY.contact.form.name[lang]} *
                      </span>
                      <input
                        type="text"
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder={UI_COPY.contact.form.namePlaceholder[lang]}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-300 bg-white text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-zinc-700">
                        {UI_COPY.contact.form.contactInfo[lang]} *
                      </span>
                      <input
                        type="text"
                        required
                        value={formContact}
                        onChange={(e) => setFormContact(e.target.value)}
                        placeholder={UI_COPY.contact.form.contactPlaceholder[lang]}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-300 bg-white text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-zinc-700">
                        {UI_COPY.contact.form.service[lang]}
                      </span>
                      <select
                        value={formScope}
                        onChange={(e) => setFormScope(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-300 bg-white text-zinc-950 focus:outline-none focus:border-zinc-950"
                      >
                        <option value="Residential Interior">Residential Interior</option>
                        <option value="Showroom Design">Showroom Design</option>
                        <option value="Kitchen Design">Kitchen Design</option>
                        <option value="Commercial Interior">Commercial Interior</option>
                        <option value="Turnkey Site Management">Turnkey Site Management</option>
                        <option value="Graphic Design & Wayfinding">Graphic Design &amp; Wayfinding</option>
                      </select>
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-zinc-700">
                        {UI_COPY.contact.form.location[lang]}
                      </span>
                      <input
                        type="text"
                        value={formLocation}
                        onChange={(e) => setFormLocation(e.target.value)}
                        placeholder={UI_COPY.contact.form.locationPlaceholder[lang]}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-300 bg-white text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950"
                      />
                    </label>
                  </div>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-zinc-700">
                      {UI_COPY.contact.form.notes[lang]}
                    </span>
                    <textarea
                      rows={4}
                      value={formNotes}
                      onChange={(e) => setFormNotes(e.target.value)}
                      placeholder={UI_COPY.contact.form.notesPlaceholder[lang]}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-300 bg-white text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 resize-y"
                    />
                  </label>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#09090B] text-white text-sm font-medium hover:bg-zinc-800 transition-colors whitespace-nowrap"
                  >
                    <span>{UI_COPY.contact.form.submit[lang]}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Clean Editorial Footer (No Admin Link, No Internal Storage Telemetry) */}
      <footer className="bg-white border-t border-zinc-200">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-zinc-200">
            <div className="space-y-1.5 max-w-md">
              <p className="font-display text-base font-semibold text-zinc-950">
                {STUDIO_PROFILE.name}
              </p>
              <p className="text-xs text-zinc-600 leading-relaxed">
                {UI_COPY.footer.tagline[lang]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-zinc-600">
              <a href="#projects" className="hover:text-zinc-950 transition-colors whitespace-nowrap">
                {UI_COPY.nav.projects[lang]}
              </a>
              <a href="#capabilities" className="hover:text-zinc-950 transition-colors whitespace-nowrap">
                {UI_COPY.nav.capabilities[lang]}
              </a>
              <a href="#about" className="hover:text-zinc-950 transition-colors whitespace-nowrap">
                {UI_COPY.nav.about[lang]}
              </a>
              <a href="#contact" className="hover:text-zinc-950 transition-colors whitespace-nowrap">
                {UI_COPY.nav.contact[lang]}
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-zinc-500">
            <p>{UI_COPY.footer.rights[lang]}</p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setLang(lang === 'en' ? 'ne' : 'en')}
                className="text-zinc-700 hover:text-zinc-950 font-medium transition-colors whitespace-nowrap"
              >
                {lang === 'en' ? 'नेपालीमा हेर्नुहोस्' : 'View in English'}
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={handleCopyLink}
                className="text-zinc-700 hover:text-zinc-950 font-medium transition-colors whitespace-nowrap"
              >
                {copiedLink ? UI_COPY.contact.copied[lang] : UI_COPY.contact.copyLink[lang]}
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setCardModalOpen(true)}
                className="text-zinc-700 hover:text-zinc-950 font-medium transition-colors whitespace-nowrap"
              >
                {UI_COPY.contact.openCard[lang]}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Project Lightbox / Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
        onInquire={handleInquireFromProject}
      />

      {/* Digital Business Card & QR Modal */}
      <BusinessCardModal
        open={cardModalOpen}
        lang={lang}
        onClose={() => setCardModalOpen(false)}
      />
    </div>
  );
}
