import { ArrowUpRight, Download } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { assets, education, experience, profile, skills } from '../data/portfolio';
import { useDoorTransition } from '../context/DoorTransitionContext';
import { PageShell } from '../components/PageShell';
import { ResilientImage } from '../components/ResilientImage';

export function InfoPage() {
  const { navigateWithFade } = useDoorTransition();
  const shouldReduceMotion = useReducedMotion();

  return (
    <PageShell pageTitle="Info">
      {/* Hero */}
      <section className="mx-auto max-w-[1440px] px-6 pb-20 pt-14 lg:px-12 lg:pt-20">
        <div className="mb-10 flex items-center justify-between border-b border-white/12 pb-6">
          <span className="font-mono text-xs tracking-[0.24em] text-[#D89B4E] tabular-nums">
            05 / INFO
          </span>
          <span className="text-xs text-[#B4AAA0]">
            {profile.location} · {profile.experienceYears}
          </span>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D89B4E]">
                {profile.name} · {profile.title}
              </p>
              <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-[#F4F0E9] sm:text-6xl">
                THE PERSON BEHIND THE CUT.
              </h1>
              <p className="mt-8 text-lg leading-relaxed text-[#F4F0E9]/90 sm:text-xl">
                {profile.summary}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-[#B4AAA0]">
                {profile.tagline}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-white/12 pt-8">
              <a
                href={profile.cvUrl}
                download={profile.cvFilename}
                className="inline-flex items-center gap-2.5 bg-[#F0BD75] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#08090B] whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
              >
                <span>DOWNLOAD CV ↓</span>
              </a>

              <button
                type="button"
                onClick={() => navigateWithFade('/contact')}
                className="inline-flex items-center gap-2 border border-white/20 bg-[#111215] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F4F0E9] whitespace-nowrap shrink-0 transition-colors hover:border-[#D89B4E]/60 hover:bg-[#191A1F]"
              >
                <span>Contact Karim</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[380px] overflow-hidden border border-white/12 bg-[#111215]">
              <ResilientImage
                src={assets.photos.infoPortrait}
                sizes="(min-width: 1024px) 40vw, 94vw"
                alt="Portrait of Karim El Agamy in a navy blazer over a light collared shirt with warm rim lighting"
                fallbackLabel="Karim El Agamy"
                style={{
                  objectPosition: '54% 22%',
                  filter: 'saturate(0.96) contrast(1.04)',
                }}
                className="h-full w-full object-cover lg:absolute lg:inset-0"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#08090B]/65 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline & Folded Education Record */}
      <section className="border-t border-white/12 bg-[#111215]/35">
        <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-6 lg:col-span-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D89B4E]">
                  Career History · {profile.experienceYears}
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F0E9] sm:text-4xl">
                  EXPERIENCE.
                </h2>
              </div>

              <div>
                <a
                  href={profile.cvUrl}
                  download={profile.cvFilename}
                  className="inline-flex items-center gap-2 border border-white/20 bg-[#111215] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F4F0E9] whitespace-nowrap shrink-0 transition-colors hover:border-[#D89B4E]/60 hover:bg-[#191A1F]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>DOWNLOAD CV ↓</span>
                </a>
              </div>
            </div>

            <div className="divide-y divide-white/12 border-t border-white/12 lg:col-span-8">
              {experience.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12"
                >
                  <div className="sm:col-span-4">
                    <p className="font-mono text-xs tracking-[0.14em] text-[#F0BD75] tabular-nums">
                      {item.dates}
                    </p>
                    <p className="mt-1.5 text-xs text-[#B4AAA0]">{item.location}</p>
                  </div>
                  <div className="sm:col-span-8">
                    <h3 className="font-display text-xl font-semibold text-[#F4F0E9]">
                      {item.company}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#B4AAA0]">{item.role}</p>
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#B4AAA0]">
                      {item.responsibilities.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-[#D89B4E]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}

              {/* Folded Verified Education Summary */}
              <div className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12">
                <div className="sm:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D89B4E]">
                    Background
                  </p>
                  <p className="mt-1.5 text-xs text-[#B4AAA0]">{profile.location}</p>
                </div>
                <div className="sm:col-span-8">
                  <h3 className="font-display text-xl font-semibold text-[#F4F0E9]">
                    {education.institution}
                  </h3>
                  <p className="mt-1 text-sm text-[#B4AAA0]">
                    {education.faculty} · Result: {education.academicResult} · Graduation Project:{' '}
                    {education.graduationProject}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Toolkit, Skills & Languages */}
      <section className="border-t border-white/12">
        <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D89B4E]">
                Skills, Software & Languages
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F0E9] sm:text-4xl">
                THE TOOLKIT.
              </h2>
            </div>

            <div className="space-y-8 lg:col-span-8">
              <div className="border border-white/12 bg-[#111215] p-7">
                <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[#D89B4E]">
                  Software
                </h3>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {skills.software.map((tool) => (
                    <div
                      key={tool.name}
                      className="flex items-center gap-3.5 border border-white/10 bg-[#08090B] px-4 py-3.5 transition-colors duration-200 hover:border-[#D89B4E]/50"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#D89B4E]/45 font-mono text-xs font-medium text-[#F0BD75]">
                        {tool.code}
                      </span>
                      <span className="text-sm text-[#F4F0E9]">{tool.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div className="border border-white/12 bg-[#111215] p-6">
                  <h3 className="font-display text-base font-semibold text-[#F4F0E9]">
                    Editing & Creative
                  </h3>
                  <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-4 text-sm text-[#B4AAA0]">
                    {skills.editingCreative.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="border border-white/12 bg-[#111215] p-6">
                  <h3 className="font-display text-base font-semibold text-[#F4F0E9]">
                    Professional
                  </h3>
                  <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-4 text-sm text-[#B4AAA0]">
                    {skills.professional.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="border border-white/12 bg-[#111215] p-6">
                  <h3 className="font-display text-base font-semibold text-[#F4F0E9]">
                    Languages
                  </h3>
                  <dl className="mt-4 space-y-3 border-t border-white/10 pt-4 text-sm">
                    {skills.languages.map((lang) => (
                      <div key={lang.language} className="flex items-baseline justify-between gap-2">
                        <dt className="text-[#F4F0E9]">{lang.language}</dt>
                        <dd className="text-xs text-[#B4AAA0]">{lang.proficiency}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Archival Portrait & Closing */}
      <section className="border-t border-white/12 bg-[#111215]/40">
        <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D89B4E]">
                BEYOND THE TIMELINE.
              </p>
              <blockquote className="mt-5 font-display text-2xl font-medium leading-snug tracking-tight text-[#F4F0E9] sm:text-4xl">
                “{profile.tagline}”
              </blockquote>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#B4AAA0]">
                Led editing workflows from raw assembly through pacing, color correction, motion
                graphics, and final broadcast delivery across agencies and production teams in
                Cairo.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigateWithFade('/work')}
                  className="inline-flex items-center gap-2 bg-[#F0BD75] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#08090B] transition-opacity hover:opacity-90"
                >
                  <span>View Selected Work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <a
                  href={profile.cvUrl}
                  download={profile.cvFilename}
                  className="inline-flex items-center gap-2 border border-white/20 bg-[#111215] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F4F0E9] transition-colors hover:border-[#D89B4E]/60"
                >
                  <span>DOWNLOAD CV ↓</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[3/4] max-w-sm overflow-hidden border border-white/12 bg-[#08090B] lg:ml-auto">
                <ResilientImage
                  src={assets.photos.doorContact}
                  sizes="(min-width: 1024px) 384px, 90vw"
                  alt="Portrait of Karim El Agamy in a navy dotted shirt seated at his desk"
                  loading="lazy"
                  style={{
                    objectPosition: '46% 24%',
                    filter: 'saturate(0.95) contrast(1.04)',
                  }}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/60 via-transparent to-[#08090B]/25"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
