import React, { useEffect, useState } from 'react';
import { X, ArrowUpRight, Layers, Hammer } from 'lucide-react';
import { Language, PortfolioProject } from '../data/portfolioData';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { GraphicSpecimenVisual } from './GraphicSpecimenVisual';

interface ProjectModalProps {
  project: PortfolioProject | null;
  lang: Language;
  onClose: () => void;
  onInquire: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  lang,
  onClose,
  onInquire,
}) => {
  const [viewMode, setViewMode] = useState<'final' | 'compare'>('final');

  useEffect(() => {
    setViewMode(project?.hasBeforeAfter ? 'compare' : 'final');
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const afterSrc = project.afterImageUrl || project.imageUrl || '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white text-zinc-900 rounded-2xl border border-zinc-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur border-b border-zinc-200">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <span>{project.location[lang]}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.area}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>
            <h2
              id="project-modal-title"
              className="font-display text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 truncate"
            >
              {project.title[lang]}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-10 h-10 shrink-0 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Media Presentation */}
        <div className="p-6 sm:p-8 space-y-6">
          {project.hasBeforeAfter && project.beforeImageUrl && (
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="inline-flex items-center gap-1 p-1 bg-zinc-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setViewMode('compare')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'compare'
                      ? 'bg-white text-zinc-950 shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {lang === 'en' ? 'Before & After Slider' : 'पहिले र पछि स्लाइडर'}
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('final')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'final'
                      ? 'bg-white text-zinc-950 shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {lang === 'en' ? 'Primary View' : 'मुख्य तस्वीर'}
                </button>
              </div>
              <span className="text-xs text-zinc-500">
                {lang === 'en'
                  ? 'Drag handle left or right to inspect transformation'
                  : 'परिवर्तन हेर्न ह्यान्डल दायाँ-बायाँ सार्नुहोस्'}
              </span>
            </div>
          )}

          {project.isGraphicSpecimen ? (
            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-zinc-200">
              <GraphicSpecimenVisual />
            </div>
          ) : project.hasBeforeAfter && viewMode === 'compare' && project.beforeImageUrl ? (
            <BeforeAfterSlider
              beforeSrc={project.beforeImageUrl}
              afterSrc={afterSrc}
              beforeLabel={project.beforeLabel?.[lang] || 'Before'}
              afterLabel={project.afterLabel?.[lang] || 'After'}
              alt={project.title[lang]}
            />
          ) : (
            <div className="aspect-[16/10] rounded-xl overflow-hidden bg-zinc-100 border border-zinc-200">
              {project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={project.title[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-sm text-zinc-500">
                  {project.title[lang]}
                </div>
              )}
            </div>
          )}

          {/* Narrative & Specifications */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
            <div className="md:col-span-7 space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-zinc-950 mb-1.5">
                  {lang === 'en' ? 'Design Overview' : 'डिजाइन सारांश'}
                </h3>
                <p className="text-[15px] leading-relaxed text-zinc-600">
                  {project.summary[lang]}
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-200">
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-950 mb-1.5">
                  <Hammer className="w-4 h-4 text-[#DC2626]" />
                  <span>
                    {lang === 'en' ? 'On-Site Execution & Craft' : 'साइट व्यवस्थापन र निर्माण'}
                  </span>
                </div>
                <p className="text-[15px] leading-relaxed text-zinc-600">
                  {project.executionNotes[lang]}
                </p>
              </div>
            </div>

            <div className="md:col-span-5 bg-zinc-50 rounded-xl border border-zinc-200 p-5 space-y-4 self-start">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-zinc-900">
                <Layers className="w-3.5 h-3.5 text-[#DC2626]" />
                <span>{lang === 'en' ? 'Project Specifications' : 'परियोजना विवरण'}</span>
              </div>

              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs text-zinc-500">
                    {lang === 'en' ? 'Scope of Work' : 'कार्य क्षेत्र'}
                  </dt>
                  <dd className="text-zinc-900 font-medium mt-0.5">{project.scope[lang]}</dd>
                </div>
                <div className="pt-2.5 border-t border-zinc-200">
                  <dt className="text-xs text-zinc-500">
                    {lang === 'en' ? 'Material Palette' : 'प्रयोग गरिएका सामग्री'}
                  </dt>
                  <dd className="text-zinc-900 mt-0.5">{project.materials[lang]}</dd>
                </div>
                <div className="pt-2.5 border-t border-zinc-200 grid grid-cols-2 gap-3">
                  <div>
                    <dt className="text-xs text-zinc-500">
                      {lang === 'en' ? 'Floor Area' : 'क्षेत्रफल'}
                    </dt>
                    <dd className="text-zinc-900 font-medium tabular-nums mt-0.5">
                      {project.area}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-500">
                      {lang === 'en' ? 'Timeline' : 'समयावधि'}
                    </dt>
                    <dd className="text-zinc-900 font-medium mt-0.5">
                      {project.timeline[lang]}
                    </dd>
                  </div>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => {
                  const title = project.title[lang];
                  onClose();
                  onInquire(title);
                }}
                className="w-full mt-2 px-4 py-2.5 rounded-lg bg-[#09090B] text-white text-xs font-medium hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>
                  {lang === 'en' ? 'Inquire About Similar Scope' : 'यस्तै परियोजनाबारे सोधपुछ गर्नुहोस्'}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
